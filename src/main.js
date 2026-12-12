import { PuzzleState, getNextHintMove } from './graph.js';
import { generateLevel } from './generator.js';
import { GameRenderer } from './renderer.js';
import { SoundEngine } from './audio.js';
import { BridgeManager, PerformanceSampler } from './bridge.js';
import { setLanguage, getLanguage, t } from './i18n.js';

const LANG_NAMES = {
  en: 'English',
  ru: 'Русский',
  es: 'Español',
  de: 'Deutsch',
  fr: 'Français',
  pt: 'Português',
  tr: 'Türkçe',
};

const appEl = document.getElementById('app');
const canvas = document.getElementById('game-canvas');
const stageWrap = document.getElementById('stage-wrap');
const hudTop = document.getElementById('hud-top');
const hudBottom = document.getElementById('hud-bottom');

// HUD elements
const lblLevel = document.getElementById('lbl-level');
const lblEdges = document.getElementById('lbl-edges');
const lblLevelsBtn = document.getElementById('lbl-levels-btn');
const lblUndo = document.getElementById('lbl-undo');
const lblReset = document.getElementById('lbl-reset');
const lblHint = document.getElementById('lbl-hint');
const hintBadge = document.getElementById('hint-count-badge');
const mechPills = document.getElementById('mechanics-pills');
const toastBanner = document.getElementById('toast-banner');

const btnUndo = document.getElementById('btn-undo');
const btnReset = document.getElementById('btn-reset');
const btnHint = document.getElementById('btn-hint');
const btnMute = document.getElementById('btn-mute');
const btnLevels = document.getElementById('btn-levels');
const btnLang = document.getElementById('btn-lang');
const iconSoundOn = document.getElementById('icon-sound-on');
const iconSoundOff = document.getElementById('icon-sound-off');

// Modals
const modalWin = document.getElementById('modal-win');
const winTitle = document.getElementById('win-title');
const winSubtitle = document.getElementById('win-subtitle');
const winMovesVal = document.getElementById('win-moves-val');
const winMovesLbl = document.getElementById('win-moves-lbl');
const btnReplay = document.getElementById('btn-replay');
const btnNext = document.getElementById('btn-next');

const modalHints = document.getElementById('modal-hints');
const hintsTitle = document.getElementById('hints-title');
const hintsDesc = document.getElementById('hints-desc');
const btnHintsWatch = document.getElementById('btn-hints-watch');
const btnHintsCancel = document.getElementById('btn-hints-cancel');
const btnHintsClose = document.getElementById('btn-hints-close');

const modalLevels = document.getElementById('modal-levels');
const levelsTitle = document.getElementById('levels-title');
const levelsGrid = document.getElementById('levels-grid');
const btnLevelsClose = document.getElementById('btn-levels-close');

const modalLang = document.getElementById('modal-lang');
const langList = document.getElementById('lang-list');
const btnLangClose = document.getElementById('btn-lang-close');

const modalPause = document.getElementById('modal-pause');
const pauseTitle = document.getElementById('pause-title');
const btnResume = document.getElementById('btn-resume');

const renderer = new GameRenderer(canvas);
const sound = new SoundEngine();
const bridgeMgr = new BridgeManager();
const perfSampler = new PerformanceSampler(bridgeMgr);

let currentLevelNum = 1;
let highestUnlocked = 1;
let hintsCount = 3;
let levelsCompletedTotal = 0;
let deviceType = 'desktop';
let levelData = null;
let puzzleState = null;
let activeHint = null;
let levelStartTime = performance.now();
let hintsUsedThisLevel = 0;
let toastTimer = null;
let lastErrorNode = null;
let isPausedByPlatform = false;

const pointerState = {
  dragging: false,
  pointerId: null,
  x: null,
  y: null,
  hoveredNode: null,
};

function applySafeArea(safe) {
  if (!safe) return;
  const top = Math.max(0, Number(safe.top) || 0);
  const bottom = Math.max(0, Number(safe.bottom) || 0);
  const left = Math.max(0, Number(safe.left) || 0);
  const right = Math.max(0, Number(safe.right) || 0);
  if (top > 0) hudTop.style.paddingTop = `${10 + top}px`;
  if (bottom > 0) hudBottom.style.paddingBottom = `${12 + bottom}px`;
  if (left > 0) appEl.style.paddingLeft = `${left}px`;
  if (right > 0) appEl.style.paddingRight = `${right}px`;
}

function showToast(text, duration = 2000) {
  clearTimeout(toastTimer);
  toastBanner.textContent = text;
  toastBanner.classList.remove('hidden');
  toastTimer = setTimeout(() => {
    toastBanner.classList.add('hidden');
  }, duration);
}

function syncMuteUI() {
  const muted = sound.userMuted;
  iconSoundOn.classList.toggle('hidden', muted);
  iconSoundOff.classList.toggle('hidden', !muted);
  btnMute.setAttribute('aria-label', muted ? t('soundOff') : t('soundOn'));
}

function applyLocalizedTexts() {
  document.getElementById('game-title').textContent = t('title');
  lblLevelsBtn.textContent = t('levels');
  lblUndo.textContent = t('undo');
  lblReset.textContent = t('reset');
  lblHint.textContent = t('hint');
  winTitle.textContent = t('levelComplete');
  winSubtitle.textContent = t('perfect');
  winMovesLbl.textContent = t('moves');
  btnReplay.textContent = t('replay');
  btnNext.textContent = t('nextLevel');
  hintsTitle.textContent = t('outOfHintsTitle');
  hintsDesc.textContent = t('outOfHintsDesc');
  btnHintsWatch.textContent = t('watchAdBtn');
  btnHintsCancel.textContent = t('cancel');
  levelsTitle.textContent = t('selectLevel');
  pauseTitle.textContent = t('paused');
  btnResume.textContent = t('resume');
  syncMuteUI();
  updateHUD();
}

function updateMechanicsPills() {
  mechPills.innerHTML = '';
  if (!levelData) return;

  const isTouch = deviceType === 'mobile' || deviceType === 'tablet';
  if (currentLevelNum === 1) {
    const p = document.createElement('span');
    p.className = 'mech-pill';
    p.textContent = isTouch ? t('tutorialTouch') : t('tutorialDesktop');
    mechPills.appendChild(p);
    return;
  }

  const hasDouble = levelData.edges.some((e) => e.requiredPasses === 2);
  const hasDirected = levelData.edges.some((e) => e.directed);
  const hasWarp = levelData.nodes.some((n) => n.warpPairId !== null && n.warpPairId !== undefined);

  if (hasDouble) {
    const p = document.createElement('span');
    p.className = 'mech-pill amber';
    p.textContent = t('tipDouble');
    mechPills.appendChild(p);
  }
  if (hasDirected) {
    const p = document.createElement('span');
    p.className = 'mech-pill violet';
    p.textContent = t('tipDirected');
    mechPills.appendChild(p);
  }
  if (hasWarp) {
    const p = document.createElement('span');
    p.className = 'mech-pill magenta';
    p.textContent = t('tipWarp');
    mechPills.appendChild(p);
  }
}

function updateHUD() {
  if (!puzzleState) return;
  lblLevel.textContent = `${t('level')} ${currentLevelNum}`;
  lblEdges.textContent = `${t('edgesLeft')}: ${puzzleState.totalRemainingPasses}`;

  btnUndo.disabled =
    puzzleState.completed || (puzzleState.history.length === 0 && puzzleState.activeNode === null);
  btnReset.disabled =
    puzzleState.completed || (puzzleState.history.length === 0 && puzzleState.activeNode === null);

  if (hintsCount > 0) {
    hintBadge.textContent = String(hintsCount);
    hintBadge.classList.remove('ad-mode');
    btnHint.classList.remove('hidden');
  } else if (bridgeMgr.isRewardedSupported()) {
    hintBadge.textContent = '+2';
    hintBadge.classList.add('ad-mode');
    btnHint.classList.remove('hidden');
  } else {
    // Requirement #8: Hide rewarded ad triggers when platform does not support rewarded ads
    hintBadge.textContent = '0';
    btnHint.classList.add('hidden');
  }
}

function loadLevel(num) {
  currentLevelNum = Math.max(1, num);
  levelData = generateLevel(currentLevelNum);
  puzzleState = new PuzzleState(levelData);
  activeHint = null;
  hintsUsedThisLevel = 0;
  levelStartTime = performance.now();
  lastErrorNode = null;
  pointerState.dragging = false;
  pointerState.hoveredNode = null;
  btnUndo.classList.remove('pulse-attention');

  modalWin.classList.add('hidden');
  modalHints.classList.add('hidden');
  modalLevels.classList.add('hidden');
  toastBanner.classList.add('hidden');

  updateMechanicsPills();
  updateHUD();

  bridgeMgr.sendPlatformLevelEvent('level_started', currentLevelNum);
  bridgeMgr.sendAnalytics('level_start', {
    level: currentLevelNum,
    nodes: levelData.nodes.length,
    edges: levelData.edges.length,
    has_double: levelData.edges.some((e) => e.requiredPasses === 2),
    has_directed: levelData.edges.some((e) => e.directed),
    has_warp: levelData.nodes.some((n) => n.warpPairId !== null),
  });
}

function handleWin() {
  sound.playWin();
  renderer.spawnWinFireworks(levelData.nodes);
  levelsCompletedTotal += 1;

  if (currentLevelNum >= highestUnlocked) {
    highestUnlocked = currentLevelNum + 1;
  }

  bridgeMgr.saveProgress({
    highest_level: highestUnlocked,
    levels_completed: levelsCompletedTotal,
  });

  const durationSec = Math.max(1, Math.round((performance.now() - levelStartTime) / 1000));
  bridgeMgr.sendPlatformLevelEvent('level_completed', currentLevelNum);
  bridgeMgr.sendAnalytics('level_complete', {
    level: currentLevelNum,
    moves: puzzleState.history.length,
    hints_used: hintsUsedThisLevel,
    duration_sec: durationSec,
  });

  winMovesVal.textContent = String(puzzleState.history.length);
  updateHUD();

  setTimeout(() => {
    if (puzzleState && puzzleState.completed) {
      modalWin.classList.remove('hidden');
    }
  }, 480);
}

function attemptStepTo(nodeId) {
  if (!puzzleState || puzzleState.completed) return;
  const res = puzzleState.stepTo(nodeId);
  if (res.ok) {
    lastErrorNode = null;
    activeHint = null;
    btnUndo.classList.remove('pulse-attention');

    if (res.started) {
      sound.playConnect(0);
      renderer.spawnNodeBurst(levelData.nodes[nodeId], '#38bdf8', 8);
    } else {
      sound.playConnect(puzzleState.history.length - 1);
      renderer.flashEdge(res.edgeId);
      renderer.spawnEdgeBurst(
        levelData.nodes[res.fromNode],
        levelData.nodes[res.landedNode],
        res.remainingEdgePasses === 0 ? '#22d3ee' : '#fbbf24',
        12
      );

      if (res.warpedFrom !== null) {
        sound.playWarp();
        renderer.spawnNodeBurst(levelData.nodes[res.warpedFrom], '#e879f9', 16);
        renderer.spawnNodeBurst(levelData.nodes[res.activeNodeAfter], '#e879f9', 16);
      }

      if (res.completed) {
        handleWin();
      }
    }
    updateHUD();
  } else if (res.reason === 'wrong_direction') {
    if (lastErrorNode !== nodeId) {
      lastErrorNode = nodeId;
      sound.playError();
      renderer.triggerShake(5, 0.2);
      showToast(t('wrongWay'), 1300);
    }
  }
}

function getCanvasCoords(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ev.clientX - rect.left,
    y: ev.clientY - rect.top,
  };
}

function setupCanvasInput() {
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener('pointerdown', (e) => {
    if (isPausedByPlatform || bridgeMgr.isAdOpen) return;
    sound.unlock();
    if (!puzzleState || puzzleState.completed) return;

    const pt = getCanvasCoords(e);
    pointerState.x = pt.x;
    pointerState.y = pt.y;
    pointerState.pointerId = e.pointerId;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId); } catch {}
    }

    const hitId = renderer.findNodeAt(pt.x, pt.y, levelData.nodes);
    pointerState.hoveredNode = hitId;

    if (hitId !== null) {
      if (puzzleState.activeNode === null) {
        attemptStepTo(hitId);
        pointerState.dragging = true;
      } else if (hitId === puzzleState.activeNode) {
        pointerState.dragging = true;
      } else {
        // Allow tapping an adjacent node directly OR switching start node if no moves made yet
        const moveCheck = puzzleState.findMoveEdge(puzzleState.activeNode, hitId);
        if (moveCheck.edgeId >= 0 || moveCheck.blockedByDirection) {
          attemptStepTo(hitId);
          pointerState.dragging = !puzzleState.completed;
        } else if (puzzleState.history.length === 0) {
          puzzleState.activeNode = null;
          puzzleState.startNode = null;
          attemptStepTo(hitId);
          pointerState.dragging = true;
        } else {
          sound.playError();
          renderer.triggerShake(4, 0.16);
        }
      }
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (isPausedByPlatform || bridgeMgr.isAdOpen) return;
    if (!puzzleState || puzzleState.completed) return;

    const pt = getCanvasCoords(e);
    pointerState.x = pt.x;
    pointerState.y = pt.y;

    const hitId = renderer.findNodeAt(pt.x, pt.y, levelData.nodes);
    pointerState.hoveredNode = hitId;
    if (hitId === null) {
      lastErrorNode = null;
    }

    if (pointerState.dragging && hitId !== null && hitId !== puzzleState.activeNode) {
      attemptStepTo(hitId);
    }
  });

  const endPointer = (e) => {
    if (pointerState.pointerId === e.pointerId) {
      pointerState.dragging = false;
      pointerState.pointerId = null;
      lastErrorNode = null;
    }
  };

  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
}

function setupControls() {
  btnUndo.addEventListener('click', () => {
    sound.unlock();
    if (!puzzleState || puzzleState.completed) return;
    const res = puzzleState.undo();
    if (res.ok) {
      sound.playUndo();
      activeHint = null;
      btnUndo.classList.remove('pulse-attention');
      updateHUD();
    }
  });

  btnReset.addEventListener('click', () => {
    sound.unlock();
    if (!puzzleState || puzzleState.completed) return;
    sound.playUndo();
    puzzleState.reset();
    activeHint = null;
    btnUndo.classList.remove('pulse-attention');
    updateHUD();
  });

  btnHint.addEventListener('click', () => {
    sound.unlock();
    if (!puzzleState || puzzleState.completed) return;

    if (hintsCount <= 0) {
      if (bridgeMgr.isRewardedSupported()) {
        modalHints.classList.remove('hidden');
      }
      return;
    }

    const hintMove = getNextHintMove(levelData, puzzleState);
    if (!hintMove) return;

    if (hintMove.deadEnd) {
      sound.playError();
      btnUndo.classList.add('pulse-attention');
      showToast(t('deadEnd'), 2400);
      return;
    }

    activeHint = hintMove;
    hintsCount = Math.max(0, hintsCount - 1);
    hintsUsedThisLevel += 1;
    sound.playClick();
    updateHUD();

    bridgeMgr.saveProgress({ hints_count: hintsCount });
    bridgeMgr.sendAnalytics('hint_used', {
      level: currentLevelNum,
      step_index: puzzleState.history.length,
      hints_remaining: hintsCount,
    });
  });

  btnMute.addEventListener('click', () => {
    sound.unlock();
    sound.setUserMuted(!sound.userMuted);
    if (!sound.userMuted) sound.playClick();
    syncMuteUI();
    bridgeMgr.saveProgress({ sound_muted: sound.userMuted });
  });

  btnReplay.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    loadLevel(currentLevelNum);
  });

  btnNext.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    // Show interstitial smoothly every 3 completed levels (Bridge controls actual frequency)
    if (levelsCompletedTotal > 0 && levelsCompletedTotal % 3 === 0) {
      bridgeMgr.showInterstitial('level_completed');
    }
    loadLevel(currentLevelNum + 1);
  });

  // Rewarded ad modal
  const closeHintsModal = () => {
    sound.playClick();
    modalHints.classList.add('hidden');
  };
  btnHintsCancel.addEventListener('click', closeHintsModal);
  btnHintsClose.addEventListener('click', closeHintsModal);

  btnHintsWatch.addEventListener('click', async () => {
    sound.playClick();
    btnHintsWatch.disabled = true;
    const result = await bridgeMgr.showRewardedForHints('free_hints');
    btnHintsWatch.disabled = false;
    modalHints.classList.add('hidden');

    if (result.rewarded) {
      hintsCount += 2;
      sound.playWin();
      bridgeMgr.saveProgress({ hints_count: hintsCount });
      updateHUD();
    } else {
      showToast(t('adUnavailable'), 2000);
    }
  });

  // Level Select modal
  btnLevels.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    renderLevelsGrid();
    modalLevels.classList.remove('hidden');
  });
  btnLevelsClose.addEventListener('click', () => {
    sound.playClick();
    modalLevels.classList.add('hidden');
  });

  // Language modal
  btnLang.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    renderLanguageList();
    modalLang.classList.remove('hidden');
  });
  btnLangClose.addEventListener('click', () => {
    sound.playClick();
    modalLang.classList.add('hidden');
  });

  // Pause Resume
  btnResume.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    isPausedByPlatform = false;
    sound.setPlatformPaused(false);
    modalPause.classList.add('hidden');
  });
}

function renderLevelsGrid() {
  levelsGrid.innerHTML = '';
  const maxShown = Math.max(25, Math.ceil((highestUnlocked + 5) / 5) * 5);
  for (let i = 1; i <= maxShown; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lvl-cell';
    btn.textContent = String(i);
    if (i === currentLevelNum) btn.classList.add('current');
    if (i > highestUnlocked) {
      btn.classList.add('locked');
      btn.disabled = true;
    } else {
      btn.addEventListener('click', () => {
        sound.playClick();
        loadLevel(i);
      });
    }
    levelsGrid.appendChild(btn);
  }
}

function renderLanguageList() {
  langList.innerHTML = '';
  const active = getLanguage();
  for (const [code, label] of Object.entries(LANG_NAMES)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn' + (code === active ? ' active' : '');
    btn.textContent = label;
    btn.addEventListener('click', () => {
      sound.playClick();
      setLanguage(code);
      applyLocalizedTexts();
      updateMechanicsPills();
      modalLang.classList.add('hidden');
    });
    langList.appendChild(btn);
  }
}

function handleResize() {
  const rect = stageWrap.getBoundingClientRect();
  renderer.resize(rect.width, rect.height);
}

let lastFrameMs = performance.now();
function loop(nowMs) {
  const dtMs = Math.min(250, Math.max(0, nowMs - lastFrameMs));
  lastFrameMs = nowMs;

  const isActive =
    !isPausedByPlatform &&
    !bridgeMgr.isAdOpen &&
    !document.hidden &&
    modalWin.classList.contains('hidden') &&
    modalLevels.classList.contains('hidden');

  perfSampler.recordFrame(dtMs, isActive);

  renderer.update(dtMs / 1000);
  renderer.render(nowMs / 1000, levelData, puzzleState, pointerState, activeHint);
  requestAnimationFrame(loop);
}

async function bootstrap() {
  // 1. Initialize Playgama Bridge SDK BEFORE drawing or starting game
  const info = await bridgeMgr.init((pct) => bridgeMgr.setLoadingProgress(pct));

  deviceType = info.deviceType || 'desktop';
  setLanguage(info.language || 'en');
  applySafeArea(info.safeArea);

  sound.setPlatformAudioEnabled(info.isAudioEnabled);
  sound.setAdActive(bridgeMgr.isInitialAdOpen());

  // Subscribe to platform audio / pause / ad / resize events
  bridgeMgr.onAudioChange((enabled) => {
    sound.setPlatformAudioEnabled(enabled);
  });
  bridgeMgr.onPauseChange((paused) => {
    isPausedByPlatform = paused;
    sound.setPlatformPaused(paused);
    if (paused) {
      modalPause.classList.remove('hidden');
    } else {
      modalPause.classList.add('hidden');
    }
  });
  bridgeMgr.onAdStateChange(({ active }) => {
    sound.setAdActive(active);
  });
  bridgeMgr.onResize(() => {
    requestAnimationFrame(handleResize);
  });

  document.addEventListener('visibilitychange', () => {
    sound.setPageHidden(document.hidden);
  });
  window.addEventListener('blur', () => sound.setPageHidden(true));
  window.addEventListener('focus', () => sound.setPageHidden(document.hidden));

  // 2. Load player progress in a single Bridge storage call
  bridgeMgr.setLoadingProgress(80);
  const saved = await bridgeMgr.loadProgress();
  highestUnlocked = saved.highest_level;
  hintsCount = saved.hints_count;
  levelsCompletedTotal = saved.levels_completed;
  sound.setUserMuted(saved.sound_muted);

  // 3. Setup UI, canvas & first level
  applyLocalizedTexts();
  setupCanvasInput();
  setupControls();
  window.addEventListener('resize', handleResize);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(handleResize).observe(stageWrap);
  }

  loadLevel(highestUnlocked);
  bridgeMgr.setLoadingProgress(100);

  // Reveal app & render first playable frame before sending game_ready
  appEl.classList.remove('app-hidden');
  handleResize();
  renderer.render(performance.now() / 1000, levelData, puzzleState, pointerState, activeHint);

  bridgeMgr.sendGameReady();
  lastFrameMs = performance.now();
  requestAnimationFrame(loop);
}

bootstrap();
