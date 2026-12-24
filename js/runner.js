import { SCENES } from './scenes.js';
import { fx } from './state.js';
import { CHAR_META, el, interpolate, formatFxSummary } from './util.js';
import { MEDIA, pickCharacterMedia, createMediaElement } from './media.js';

export function createRunner({ getState, onFx, onClose, onQuickAction }) {
  let sceneId = null;
  let idx = 0;
  let postHook = null;
  let timer = null;
  let typing = false;
  let fullText = '';

  function clearTimer() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    typing = false;
  }

  function currentStep() {
    if (!sceneId || !SCENES[sceneId]) return null;
    return SCENES[sceneId].steps[idx] || null;
  }

  function isReducedMotion() {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function renderDOM() {
    if (typeof document === 'undefined') return;
    const overlay = document.getElementById('dialogue-overlay');
    if (!overlay) return;

    const step = currentStep();
    if (!step) {
      overlay.classList.add('hidden');
      overlay.replaceChildren();
      return;
    }

    const state = getState();
    const scene = SCENES[sceneId];
    const speakerId = step.w !== undefined ? step.w : scene.who;
    const charInfo = speakerId ? CHAR_META[speakerId] : null;

    overlay.classList.remove('hidden');
    overlay.replaceChildren();

    const stage = el('div', { class: 'renpy-stage' });

    // Center-stage real character photo or MP4 video
    const spriteWrap = el('div', { class: 'renpy-sprite-wrap' });
    if (step.t === 'media') {
      const entry = MEDIA.find(m => m.id === step.asset);
      const mediaChar = entry?.char || speakerId || 'boss';
      const mediaItem = pickCharacterMedia(mediaChar, entry?.contentType || 'sex', idx + state.day);
      const mediaEl = createMediaElement(mediaItem, {
        className: 'renpy-sprite-media',
        alt: entry?.title || mediaChar,
        controls: false,
        autoplay: true
      });
      if (mediaEl) spriteWrap.appendChild(mediaEl);
    } else if (speakerId) {
      const mediaItem = pickCharacterMedia(speakerId, 'chat', idx + state.day + state.slot);
      const mediaEl = createMediaElement(mediaItem, {
        className: 'renpy-sprite-media',
        alt: charInfo?.name || speakerId,
        controls: false,
        autoplay: true
      });
      if (mediaEl) spriteWrap.appendChild(mediaEl);
    }
    stage.appendChild(spriteWrap);

    // Centered Ren'Py Choice Menu with full effect & outcome preview
    if (step.t === 'c') {
      const choicesWrap = el('div', { class: 'renpy-choices-wrap' });
      step.o.forEach((opt, i) => {
        const unlocked = typeof opt.req === 'function' ? Boolean(opt.req(state)) : true;
        const fxText = formatFxSummary(opt.fx);
        choicesWrap.appendChild(
          el('button', {
            class: 'renpy-choice-btn',
            type: 'button',
            disabled: !unlocked ? 'disabled' : null,
            onClick: (e) => {
              e.stopPropagation();
              choose(i);
            }
          }, [
            el('span', { class: 'choice-main-label', text: unlocked ? opt.l : `🔒 ${opt.l}` }),
            fxText ? el('span', { class: 'choice-fx-hint', text: fxText }) : null
          ])
        );
      });
      stage.appendChild(choicesWrap);
    }

    // Bottom Ren'Py Textbox + Namebox
    const textboxWrap = el('div', { class: 'renpy-textbox-wrap' });
    if (charInfo) {
      textboxWrap.appendChild(
        el('div', { class: 'renpy-namebox', style: `color:${charInfo.color}` }, [
          el('span', { text: charInfo.name }),
          el('span', { class: 'chip', text: charInfo.role })
        ])
      );
    }

    const textbox = el('div', {
      class: `renpy-textbox ${charInfo ? '' : 'no-namebox'}`
    });

    if (step.t === 'n' || step.t === 'l') {
      fullText = interpolate(step.x, state, speakerId);
      const textEl = el('div', {
        class: `dialogue-text ${step.t === 'n' ? 'is-narration' : ''}`
      });
      textbox.appendChild(textEl);

      const speed = isReducedMotion() ? 0 : (state?.settings?.speed ?? 22);
      if (speed <= 0) {
        textEl.textContent = fullText;
        typing = false;
      } else {
        typing = true;
        let pos = 0;
        textEl.textContent = '';
        timer = setInterval(() => {
          pos += 1;
          textEl.textContent = fullText.slice(0, pos);
          if (pos >= fullText.length) clearTimer();
        }, speed);
      }

      textbox.appendChild(
        el('div', { style: 'display:flex;justify-content:space-between;align-items:center;' }, [
          el('span', { class: 'label-mono', text: 'Click or Space / Enter' }),
          el('button', {
            class: 'btn btn-ghost',
            style: 'padding:4px 12px;font-size:12px;',
            type: 'button',
            text: 'Continue ▸',
            onClick: (e) => { e.stopPropagation(); advance(); }
          })
        ])
      );
      textbox.onclick = () => advance();
    } else if (step.t === 'media') {
      const entry = MEDIA.find(m => m.id === step.asset);
      textbox.appendChild(
        el('div', {}, [
          el('span', { class: 'chip chip-amber', text: 'Gallery Unlocked' }),
          el('div', { class: 'dialogue-text', style: 'margin-top:8px;', text: `${entry?.title || step.asset} — ${entry?.caption || ''}` })
        ])
      );
      textbox.appendChild(
        el('div', { style: 'display:flex;justify-content:flex-end;' }, [
          el('button', {
            class: 'btn btn-primary',
            type: 'button',
            text: 'Continue ▸',
            onClick: (e) => { e.stopPropagation(); advance(); }
          })
        ])
      );
      textbox.onclick = () => advance();
    } else if (step.t === 'c') {
      textbox.appendChild(
        el('div', { class: 'dialogue-text is-narration', text: 'Choose how to respond…' })
      );
      textbox.onclick = null;
    }

    textboxWrap.appendChild(textbox);
    stage.appendChild(textboxWrap);

    // Ren'Py Quick Menu Bar
    const quickBar = el('div', { class: 'renpy-quick-menu' }, [
      el('button', { class: 'renpy-quick-btn', type: 'button', text: 'Journal', onClick: () => onQuickAction?.('journal') }),
      el('button', { class: 'renpy-quick-btn', type: 'button', text: 'Walkthrough', onClick: () => onQuickAction?.('walkthrough') }),
      el('button', { class: 'renpy-quick-btn', type: 'button', text: 'Bag', onClick: () => onQuickAction?.('bag') }),
      el('button', { class: 'renpy-quick-btn', type: 'button', text: 'Settings', onClick: () => onQuickAction?.('settings') }),
      el('button', { class: 'renpy-quick-btn', type: 'button', text: 'Fullscreen', onClick: () => onQuickAction?.('fullscreen') }),
      el('button', { class: 'renpy-quick-btn', type: 'button', text: state.settings.audio ? 'Mute 🔊' : 'Muted 🔇', onClick: () => { onQuickAction?.('mute'); renderDOM(); } })
    ]);
    stage.appendChild(quickBar);

    overlay.appendChild(stage);
  }

  function processAutoSteps() {
    while (sceneId) {
      const step = currentStep();
      if (!step) {
        closeScene();
        return;
      }
      if (step.t === 'fx') {
        const s = getState();
        fx(s, step.fx);
        onFx?.(s, step.fx);
        idx += 1;
        continue;
      }
      if (step.t === 'jump') {
        clearTimer();
        sceneId = step.j;
        idx = 0;
        continue;
      }
      if (step.t === 'end') {
        closeScene();
        return;
      }
      break;
    }
    renderDOM();
  }

  function openScene(id, hook = null) {
    if (!SCENES[id]) return;
    clearTimer();
    sceneId = id;
    idx = 0;
    postHook = hook;
    processAutoSteps();
  }

  function advance() {
    if (!sceneId) return;
    const step = currentStep();
    if (!step) {
      closeScene();
      return;
    }
    if (typing) {
      clearTimer();
      if (typeof document !== 'undefined') {
        const t = document.querySelector('#dialogue-overlay .dialogue-text');
        if (t) t.textContent = fullText;
      }
      return;
    }
    if (step.t === 'c') return;
    idx += 1;
    processAutoSteps();
  }

  function choose(index) {
    if (!sceneId) return;
    const step = currentStep();
    if (!step || step.t !== 'c') return;
    const opt = step.o[index];
    if (!opt) return;
    const state = getState();
    if (typeof opt.req === 'function' && !opt.req(state)) return;

    clearTimer();
    if (opt.fx) {
      fx(state, opt.fx);
      onFx?.(state, opt.fx);
    }
    if (opt.j) {
      sceneId = opt.j;
      idx = 0;
    } else {
      idx += 1;
    }
    processAutoSteps();
  }

  function closeScene() {
    clearTimer();
    const hook = postHook;
    sceneId = null;
    idx = 0;
    postHook = null;
    if (typeof document !== 'undefined') {
      const overlay = document.getElementById('dialogue-overlay');
      if (overlay) {
        overlay.classList.add('hidden');
        overlay.replaceChildren();
      }
    }
    hook?.();
    onClose?.();
  }

  return {
    openScene,
    advance,
    choose,
    closeScene,
    isOpen: () => sceneId !== null,
    currentStep,
    currentSceneId: () => sceneId
  };
}
