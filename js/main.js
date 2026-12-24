import { freshState, fx } from './state.js';
import { spendSlot, newDay } from './time.js';
import { evaluateEnding } from './stats.js';
import { saveGame, loadGame, hasSave, clearSave } from './save.js';
import { maybeEvent } from './events.js';
import { sideSceneFor } from './scenes.js';
import { createRunner } from './runner.js';
import { refreshHUD } from './hud.js';
import { renderMap } from './map.js';
import { showScreen, renderTitle, renderLocation, renderEnding } from './render.js';
import { openModal, closeModal, isModalOpen } from './modals.js';
import { renderShop } from './shop.js';
import { renderBag } from './bag.js';
import { renderJournal } from './journal.js';
import { renderSettings, renderHowToPlay } from './settings.js';
import { renderWalkthrough } from './walkthrough.js';
import { initAudio, setAudio, sfx } from './audio.js';
import { CHAR_META, toast } from './util.js';

let state = freshState();
let currentScreen = 'title';

const runner = createRunner({
  getState: () => state,
  onFx: () => {
    saveGame(state);
    refreshAllHUD();
  },
  onClose: () => {
    saveGame(state);
    checkEndingsAndRefresh();
  },
  onQuickAction: (action) => {
    if (action === 'journal') { sfx('click'); openModal('Journal & Gallery', renderJournal(state)); }
    else if (action === 'walkthrough') { sfx('click'); openModal('Walkthrough Path', renderWalkthrough(state)); }
    else if (action === 'bag') { sfx('click'); openBagModal(); }
    else if (action === 'settings') { sfx('click'); openSettingsModal(); }
    else if (action === 'fullscreen') { toggleFullscreen(); }
    else if (action === 'mute') {
      state.settings.audio = !state.settings.audio;
      setAudio(state.settings.audio);
      saveGame(state);
      refreshAllHUD();
    }
  }
});

function toggleFullscreen() {
  if (typeof document === 'undefined') return;
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

function refreshAllHUD() {
  refreshHUD(state, {
    onMap: () => { sfx('move'); goMap(); },
    onJournal: () => { sfx('click'); openModal('Journal & Gallery', renderJournal(state)); },
    onWalkthrough: () => { sfx('click'); openModal('Walkthrough Path', renderWalkthrough(state)); },
    onShop: () => { sfx('click'); openShopModal(); },
    onBag: () => { sfx('click'); openBagModal(); },
    onFullscreen: () => toggleFullscreen(),
    onToggleMute: () => {
      state.settings.audio = !state.settings.audio;
      setAudio(state.settings.audio);
      saveGame(state);
      refreshAllHUD();
    },
    onSettings: () => { sfx('click'); openSettingsModal(); }
  });
}

function openShopModal() {
  openModal('Ninth Floor Shop', renderShop(state, () => {
    sfx('buy');
    saveGame(state);
    refreshAllHUD();
    openShopModal();
  }));
}

function openBagModal() {
  openModal('Bag & Gifts', renderBag(state, () => {
    sfx('click');
    saveGame(state);
    refreshAllHUD();
    if (currentScreen === 'location') goLocation();
    openBagModal();
  }));
}

function openSettingsModal() {
  openModal('Settings', renderSettings(state, {
    onAudioChange: (v) => { state.settings.audio = v; setAudio(v); saveGame(state); refreshAllHUD(); },
    onSpeedChange: (v) => { state.settings.speed = v; saveGame(state); },
    onDiffChange: (v) => { state.settings.diff = v; saveGame(state); },
    onLocalMediaChange: (v) => { state.settings.localMedia = v; saveGame(state); },
    onSave: () => saveGame(state),
    onLoad: () => {
      const loaded = loadGame();
      if (loaded) {
        state = loaded;
        closeModal();
        toast('Save loaded.', 'success');
        goMap();
      } else {
        toast('No saved game found.', 'warning');
      }
    },
    onRestart: () => {
      closeModal();
      clearSave();
      state = freshState();
      bootTitle();
    }
  }));
}

function setEnding(endingId) {
  state.ending = endingId;
  saveGame(state);
  currentScreen = 'ending';
  sfx('end');
  showScreen('ending');
  renderEnding(state, endingId, () => {
    clearSave();
    state = freshState();
    bootTitle();
  });
}

function checkEndingsAndRefresh() {
  const endingId = evaluateEnding(state);
  if (endingId) {
    setEnding(endingId);
    return true;
  }
  if (state.day === 2 && !state.flags?.day2 && !runner.isOpen()) {
    runner.openScene('ch2_day2_start', () => goMap());
    return true;
  }
  if (state.day === 3 && !state.flags?.day3 && !runner.isOpen()) {
    runner.openScene('ch3_day3_start', () => goMap());
    return true;
  }
  if (state.day === 4 && !state.flags?.day4 && !runner.isOpen()) {
    runner.openScene('ch4_day4_start', () => goMap());
    return true;
  }
  if (state.day === 5 && !state.flags?.day5 && !runner.isOpen()) {
    runner.openScene('ch5_day5_start', () => goMap());
    return true;
  }
  if (state.day === 6 && !state.flags?.day6 && !runner.isOpen()) {
    runner.openScene('ch6_day6_start', () => goMap());
    return true;
  }
  if (state.day === 7 && !state.flags?.day7 && !runner.isOpen()) {
    runner.openScene('ch7_day7_start', () => goMap());
    return true;
  }
  if (state.day === 8 && !state.flags?.day8 && !runner.isOpen()) {
    runner.openScene('ch8_day8_start', () => goMap());
    return true;
  }
  if (state.day === 9 && !state.flags?.day9 && !runner.isOpen()) {
    runner.openScene('ch9_day9_start', () => goMap());
    return true;
  }
  if (state.day >= 10 && !state.flags?.ch10_begun && !runner.isOpen()) {
    runner.openScene('ch10_start', () => checkEndingsAndRefresh());
    return true;
  }
  if (state.main === 5 && state.day >= 6 && !runner.isOpen()) {
    runner.openScene('M6', () => {
      const postEnd = evaluateEnding(state);
      if (postEnd) setEnding(postEnd);
      else goMap();
    });
    return true;
  }
  refreshAllHUD();
  if (currentScreen === 'location') goLocation();
  else if (currentScreen === 'map') goMap();
  return false;
}

function goMap() {
  currentScreen = 'map';
  showScreen('map');
  refreshAllHUD();
  renderMap(state, {
    onMove: (roomId) => {
      sfx('move');
      state.location = roomId;
      saveGame(state);
      goLocation();
    },
    onTalk: (cid) => handleTalk(cid)
  });
}

function goLocation() {
  currentScreen = 'location';
  showScreen('location');
  refreshAllHUD();
  renderLocation(state, {
    onBack: () => { sfx('move'); goMap(); },
    onAction: (act) => handleAction(act),
    onTalk: (cid) => handleTalk(cid),
    onOpenBag: () => { sfx('click'); openBagModal(); }
  });
}

function handleAction(act) {
  if (!act.req(state).ok) return;
  if (act.endDay) {
    sfx('end');
    newDay(state);
    saveGame(state);
    if (!checkEndingsAndRefresh()) goMap();
    return;
  }

  if (act.sceneId) {
    sfx('story');
    const hook = () => {
      if (act.cost > 0) spendSlot(state, act.cost);
      saveGame(state);
    };
    runner.openScene(act.sceneId, hook);
    return;
  }

  sfx('click');
  if (typeof act.fx === 'function') {
    fx(state, act.fx(state));
  }
  const evId = act.eventChance ? maybeEvent(state, state.location) : null;
  if (act.cost > 0) spendSlot(state, act.cost);
  saveGame(state);

  if (evId) {
    runner.openScene(evId);
  } else {
    checkEndingsAndRefresh();
  }
}

function handleTalk(cid) {
  const sid = sideSceneFor(cid, state);
  if (sid) {
    sfx('story');
    runner.openScene(sid);
    return;
  }
  const ch = CHAR_META[cid];
  const st = state.chars[cid];
  sfx('click');
  toast(`${ch.name}: "Keep your head sharp today." (Aff ${st.aff}, Trust ${st.trust})`, 'info');
}

function startGame() {
  initAudio(state.settings.audio);
  if (!state.flags.introDone) {
    runner.openScene('intro', () => goMap());
  } else {
    goMap();
  }
}

function bootTitle() {
  currentScreen = 'title';
  showScreen('title');
  const existing = loadGame();
  const savedSummary = existing ? `Day ${existing.day}` : null;
  let chosenDiff = state.settings.diff || 'normal';

  renderTitle({
    hasSavedGame: Boolean(existing),
    savedSummary,
    diff: chosenDiff,
    onDiffChange: (d) => {
      chosenDiff = d;
      state.settings.diff = d;
    },
    onNewGame: () => {
      state = freshState();
      state.settings.diff = chosenDiff;
      saveGame(state);
      startGame();
    },
    onContinue: () => {
      const loaded = loadGame();
      if (loaded) {
        state = loaded;
        startGame();
      }
    },
    onHowTo: () => openModal('How to Play', renderHowToPlay()),
    onWalkthrough: () => openModal('Walkthrough Path', renderWalkthrough(state)),
    onFullscreen: () => toggleFullscreen()
  });
}

function bindGlobalKeys() {
  if (typeof document === 'undefined') return;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isModalOpen()) {
      closeModal();
      return;
    }
    if ((e.key === ' ' || e.key === 'Enter') && runner.isOpen()) {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'BUTTON') return;
      e.preventDefault();
      runner.advance();
    }
  });
}

if (typeof window !== 'undefined') {
  window.__AH = {
    get state() { return state; },
    openScene: (id, hook) => runner.openScene(id, hook),
    fx: (effects) => { fx(state, effects); saveGame(state); checkEndingsAndRefresh(); },
    newDay: () => { newDay(state); saveGame(state); checkEndingsAndRefresh(); },
    setEnding
  };

  bindGlobalKeys();
  bootTitle();
}
