let ctx = null;
let masterGain = null;
let ambGain = null;
let audioEnabled = true;

export function initAudio(enabled = true) {
  audioEnabled = Boolean(enabled);
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  if (!ctx) {
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = audioEnabled ? 0.5 : 0;
    masterGain.connect(ctx.destination);

    // Single persistent subtle low ambience hum
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    ambGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 68;
    filter.type = 'lowpass';
    filter.frequency.value = 180;
    ambGain.gain.value = 0.035;
    osc.connect(filter);
    filter.connect(ambGain);
    ambGain.connect(masterGain);
    osc.start();
  }

  if (ctx.state === 'suspended' && audioEnabled) {
    ctx.resume().catch(() => {});
  }
}

export function setAudio(enabled) {
  audioEnabled = Boolean(enabled);
  if (masterGain && ctx) {
    masterGain.gain.setTargetAtTime(audioEnabled ? 0.5 : 0, ctx.currentTime, 0.04);
  }
  if (ctx && ctx.state === 'suspended' && audioEnabled) {
    ctx.resume().catch(() => {});
  }
}

export function isAudioEnabled() {
  return audioEnabled;
}

export function sfx(kind = 'click') {
  if (!audioEnabled || !ctx || !masterGain) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  const profiles = {
    click: { freq: 520, end: 420, dur: 0.045, type: 'triangle', vol: 0.09 },
    move: { freq: 340, end: 440, dur: 0.07, type: 'sine', vol: 0.1 },
    buy: { freq: 580, end: 760, dur: 0.09, type: 'triangle', vol: 0.11 },
    story: { freq: 440, end: 554, dur: 0.14, type: 'sine', vol: 0.12 },
    end: { freq: 330, end: 220, dur: 0.18, type: 'sine', vol: 0.12 }
  };
  const p = profiles[kind] || profiles.click;

  osc.type = p.type;
  osc.frequency.setValueAtTime(p.freq, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(60, p.end), now + p.dur);

  gain.gain.setValueAtTime(p.vol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + p.dur);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(now);
  osc.stop(now + p.dur + 0.01);
}
