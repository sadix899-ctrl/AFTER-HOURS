import { fx } from './state.js';
import { SCENES } from './scenes.js';
import { CHAR_META, interpolate } from './util.js';
import { MEDIA, characterPortraitSVG, galleryCardSVG, pickLocalMedia, isLocalMediaEnabled } from './media.js';
import { sfx } from './audio.js';

export function createRunner({ getState, onFx, onClose }) {
  let sceneId = null;
  let idx = 0;
  let postHook = null;
  let typingTimer = null;
  let typingFull = '';
  let isTyping = false;

  function clearTyping() {
    if (typingTimer) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
    isTyping = false;
  }

  function reducedMotion() {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function currentScene() {
    return sceneId ? SCENES[sceneId] : null;
  }

  function currentStep() {
    const sc = currentScene();
    return sc ? sc.steps[idx] || null : null;
  }

  function finishTypingDOM() {
    clearTyping();
    if (typeof document === 'undefined') return;
    const textEl = document.getElementById('dlg-text');
    if (textEl) textEl.textContent = typingFull;
  }

  function renderStep() {
    const sc = currentScene();
    const step = currentStep();
    const state = getState();
    if (!sc || !step) {
      closeScene();
      return;
    }

    if (step.t === 'fx') {
      fx(state, step.fx);
      onFx?.(state);
      idx += 1;
      renderStep();
      return;
    }
    if (step.t === 'jump') {
      sceneId = step.j;
      idx = 0;
      renderStep();
      return;
    }
    if (step.t === 'end') {
      closeScene();
      return;
    }

    if (typeof document === 'undefined') return;

    const overlay = document.getElementById('dialogue-overlay');
    const speakerEl = document.getElementById('dlg-speaker');
    const roleEl = document.getElementById('dlg-role');
    const portraitEl = document.getElementById('dlg-portrait');
    const mediaEl = document.getElementById('dlg-media');
    const textEl = document.getElementById('dlg-text');
    const choicesEl = document.getElementById('dlg-choices');
    const hintEl = document.getElementById('dlg-hint');

    if (!overlay) return;
    overlay.classList.add('is-open');

    const who = step.w !== undefined ? step.w : sc.who;
    const meta = who ? CHAR_META[who] : null;

    if (speakerEl) {
      speakerEl.textContent = meta ? meta.name : (step.t === 'n' ? 'Narrator' : 'Ninth Floor');
      speakerEl.style.color = meta ? meta.color : 'var(--dim)';
    }
    if (roleEl) {
      roleEl.textContent = meta ? `${meta.role} · ${meta.age}` : `Day ${state.day}`;
    }
    if (portraitEl) {
      if (who && CHAR_META[who]) {
        portraitEl.style.display = '';
        const local = isLocalMediaEnabled(state)
          ? pickLocalMedia(who, 'chat', state, state.day + state.slot + idx)
          : null;
        if (local && local.type === 'image') {
          portraitEl.innerHTML = '';
          const img = document.createElement('img');
          img.src = local.file;
          img.alt = meta.name;
          img.style.width = '100%';
          img.style.height = '112px';
          img.style.objectFit = 'cover';
          img.style.borderRadius = '4px';
          portraitEl.appendChild(img);
        } else {
          portraitEl.innerHTML = characterPortraitSVG(who);
        }
      } else {
        portraitEl.innerHTML = '';
        portraitEl.style.display = 'none';
      }
    }

    if (mediaEl) {
      mediaEl.innerHTML = '';
      mediaEl.hidden = true;
      if (step.t === 'media') {
        const entry = MEDIA.find(m => m.id === step.asset);
        if (entry) {
          mediaEl.hidden = false;
          const localSex = isLocalMediaEnabled(state)
            ? pickLocalMedia(entry.char, 'sex', state, state.day + idx)
            : null;
          if (localSex && localSex.type === 'image') {
            const img = document.createElement('img');
            img.src = localSex.file;
            img.alt = entry.title;
            mediaEl.appendChild(img);
          } else if (localSex && localSex.type === 'video') {
            const vid = document.createElement('video');
            vid.src = localSex.file;
            vid.controls = true;
            vid.muted = true;
            mediaEl.appendChild(vid);
          } else {
            mediaEl.innerHTML = galleryCardSVG(entry);
          }
          const cap = document.createElement('div');
          cap.className = 'action-row__desc';
          cap.style.marginTop = '8px';
          cap.textContent = entry.caption;
          mediaEl.appendChild(cap);
        }
      }
    }

    if (choicesEl) choicesEl.innerHTML = '';
    if (hintEl) hintEl.style.display = step.t === 'c' ? 'none' : '';

    clearTyping();
    if (step.t === 'c') {
      if (textEl) {
        textEl.className = 'dlg-text is-narration';
        textEl.textContent = 'Choose your response:';
      }
      if (choicesEl) {
        step.o.forEach((opt, i) => {
          const allowed = typeof opt.req === 'function' ? Boolean(opt.req(state)) : true;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'choice-row';
          btn.style.setProperty('--choice-accent', meta ? meta.color : 'var(--teal)');
          btn.disabled = !allowed;
          btn.textContent = allowed ? opt.l : `🔒 ${opt.l}`;
          if (allowed) {
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              sfx('click');
              choose(i);
            });
          }
          choicesEl.appendChild(btn);
        });
      }
      return;
    }

    if (step.t === 'media') {
      if (textEl) {
        textEl.className = 'dlg-text is-narration';
        textEl.textContent = 'Memory saved to Journal Gallery.';
      }
      return;
    }

    const formatted = interpolate(step.x, state, who);
    typingFull = formatted;
    if (textEl) {
      textEl.className = step.t === 'n' ? 'dlg-text is-narration' : 'dlg-text';
      const speed = reducedMotion() ? 0 : (state?.settings?.speed ?? 22);
      if (speed <= 0) {
        textEl.textContent = formatted;
      } else {
        let pos = 0;
        textEl.textContent = '';
        isTyping = true;
        typingTimer = setInterval(() => {
          pos += 1;
          textEl.textContent = formatted.slice(0, pos);
          if (pos >= formatted.length) {
            clearTyping();
          }
        }, speed);
      }
    }
  }

  function openScene(id, hook = null) {
    if (!SCENES[id]) return;
    clearTyping();
    sceneId = id;
    idx = 0;
    postHook = hook;
    renderStep();
  }

  function advance() {
    if (!sceneId) return;
    if (isTyping) {
      finishTypingDOM();
      return;
    }
    const step = currentStep();
    if (!step || step.t === 'c') return;
    idx += 1;
    renderStep();
  }

  function choose(optionIndex) {
    const step = currentStep();
    const state = getState();
    if (!step || step.t !== 'c') return;
    const opt = step.o[optionIndex];
    if (!opt) return;
    if (typeof opt.req === 'function' && !opt.req(state)) return;

    clearTyping();
    if (opt.fx) {
      fx(state, opt.fx);
      onFx?.(state);
    }
    if (opt.j) {
      sceneId = opt.j;
      idx = 0;
      renderStep();
    } else {
      idx += 1;
      renderStep();
    }
  }

  function closeScene() {
    if (!sceneId) return;
    clearTyping();
    sceneId = null;
    idx = 0;
    if (typeof document !== 'undefined') {
      const overlay = document.getElementById('dialogue-overlay');
      if (overlay) overlay.classList.remove('is-open');
    }
    const hook = postHook;
    postHook = null;
    hook?.();
    onClose?.();
  }

  return {
    openScene,
    advance,
    choose,
    closeScene,
    isOpen: () => sceneId !== null,
    currentSceneId: () => sceneId,
    currentStep
  };
}
