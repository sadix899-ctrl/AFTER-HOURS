let ctx = null;
let masterGain = null;
let ambienceOsc = null;
let audioEnabled = true;

export function initAudio(enabled = true) {
  audioEnabled = Boolean(enabled);
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  if (!ctx) {
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = audioEnabled ? 0.14 : 0;
    masterGain.connect(ctx.destination);

    // Subtle low-frequency office hum
    ambienceOsc = ctx.createOscillator();
    const ambGain = ctx.createGain();
    ambienceOsc.type = 'sine';
    ambienceOsc.frequency.value = 64;
    ambGain.gain.value = 0.04;
    ambienceOsc.connect(ambGain);
    ambGain.connect(masterGain);
    ambienceOsc.start();
  }

  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  setAudio(audioEnabled);
}

export function setAudio(enabled) {
  audioEnabled = Boolean(enabled);
  if (masterGain && ctx) {
    masterGain.gain.setTargetAtTime(audioEnabled ? 0.14 : 0, ctx.currentTime, 0.03);
  }
}

export function isAudioEnabled() {
  return audioEnabled;
}

export function sfx(kind = 'click') {
  if (!audioEnabled || !ctx || !masterGain) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  const tones = {
    click: [440, 0.045, 'triangle'],
    move: [330, 0.06, 'sine'],
    buy: [587, 0.08, 'triangle'],
    story: [523, 0.12, 'sine'],
    end: [261, 0.16, 'sine']
  };
  const [freq, dur, type] = tones[kind] || tones.click;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(now);
  osc.stop(now + dur + 0.01);
}
