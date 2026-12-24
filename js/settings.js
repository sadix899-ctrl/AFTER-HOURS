import { el, toast } from './util.js';

export function renderSettings(state, { onAudioChange, onSpeedChange, onDiffChange, onLocalMediaChange, onSave, onLoad, onRestart }) {
  const wrap = el('div', { class: 'list-stack', style: 'gap:14px;' });

  // Audio toggle
  const audioBtn = el('button', {
    class: `btn ${state.settings.audio ? 'btn-primary' : 'btn-ghost'}`,
    type: 'button',
    text: state.settings.audio ? '🔊 Audio On' : '🔇 Muted',
    onClick: () => {
      onAudioChange(!state.settings.audio);
      audioBtn.textContent = state.settings.audio ? '🔊 Audio On' : '🔇 Muted';
      audioBtn.className = `btn ${state.settings.audio ? 'btn-primary' : 'btn-ghost'}`;
    }
  });

  // Text speed slider
  const speedVal = el('span', { class: 'chip', text: state.settings.speed === 0 ? 'Instant' : `${state.settings.speed}ms` });
  const speedInput = el('input', {
    type: 'range',
    min: '0',
    max: '60',
    step: '2',
    value: String(state.settings.speed)
  });
  speedInput.addEventListener('input', () => {
    const v = Number(speedInput.value);
    onSpeedChange(v);
    speedVal.textContent = v === 0 ? 'Instant' : `${v}ms`;
  });

  // Difficulty select
  const diffSelect = el('select', {
    style: 'background:var(--surface-2);color:var(--ink);border:1px solid var(--line);border-radius:6px;padding:6px 10px;'
  }, [
    el('option', { value: 'easy', text: 'Easy (×0.7 drain, ×1.3 pay)' }),
    el('option', { value: 'normal', text: 'Normal (×1.0)' }),
    el('option', { value: 'hard', text: 'Hard (×1.35 drain, ×1.4 suspicion)' })
  ]);
  diffSelect.value = state.settings.diff;
  diffSelect.addEventListener('change', () => onDiffChange(diffSelect.value));

  // Local media toggle
  const mediaBtn = el('button', {
    class: `btn ${state.settings.localMedia ? 'btn-primary' : 'btn-ghost'}`,
    type: 'button',
    text: state.settings.localMedia ? 'Local Content: On' : 'Local Content: Stylized SVG Only',
    onClick: () => {
      onLocalMediaChange(!state.settings.localMedia);
      mediaBtn.textContent = state.settings.localMedia ? 'Local Content: On' : 'Local Content: Stylized SVG Only';
      mediaBtn.className = `btn ${state.settings.localMedia ? 'btn-primary' : 'btn-ghost'}`;
    }
  });

  wrap.appendChild(el('div', { class: 'card', style: 'background:var(--surface-2);display:flex;justify-content:space-between;align-items:center;' }, [
    el('span', { text: 'Sound & Ambience' }),
    audioBtn
  ]));

  wrap.appendChild(el('div', { class: 'card', style: 'background:var(--surface-2);display:flex;justify-content:space-between;align-items:center;gap:12px;' }, [
    el('span', { text: 'Typewriter Speed' }),
    el('div', { style: 'display:flex;align-items:center;gap:10px;' }, [speedInput, speedVal])
  ]));

  wrap.appendChild(el('div', { class: 'card', style: 'background:var(--surface-2);display:flex;justify-content:space-between;align-items:center;' }, [
    el('span', { text: 'Difficulty' }),
    diffSelect
  ]));

  wrap.appendChild(el('div', { class: 'card', style: 'background:var(--surface-2);display:flex;justify-content:space-between;align-items:center;' }, [
    el('span', { text: 'Character Content Folder' }),
    mediaBtn
  ]));

  wrap.appendChild(el('div', { style: 'display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;' }, [
    el('button', { class: 'btn btn-primary', type: 'button', text: 'Save Game', onClick: () => { onSave(); toast('Game saved.', 'success'); } }),
    el('button', { class: 'btn btn-ghost', type: 'button', text: 'Load Save', onClick: onLoad }),
    el('button', { class: 'btn btn-danger', type: 'button', text: 'Restart Week', onClick: onRestart })
  ]));

  return wrap;
}

export function renderHowToPlay() {
  return el('div', { class: 'list-stack', style: 'color:var(--dim);font-size:14px;' }, [
    el('p', { style: 'margin:0;', text: '• Each day has 4 time slots: Morning (08:00), Afternoon (13:00), Evening (18:00), Night (23:00).' }),
    el('p', { style: 'margin:0;', text: '• Moving between rooms on the Ninth Floor is free. Actions spend 1 slot. Night actions roll to the next morning.' }),
    el('p', { style: 'margin:0;', text: '• Follow the amber objective marker to advance the Row 44 audit mystery (M1 → M6) before Day 8.' }),
    el('p', { style: 'margin:0;', text: '• Talk to Nusrat, Riya, and Sadia to advance their 3-stage side arcs (Affection ≥ 0 / 25 / 50). Stage 3 bonds are consent-gated and unlock Gallery moments.' }),
    el('p', { style: 'margin:0;', text: '• Keep Stress and Suspicion below 100%, or the week ends early.' })
  ]);
}
