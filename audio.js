(function () {
  const MUTE_KEY = 'resv_mute';
  let muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (_) {}

  let unlocked = false;

  const amb = new Audio('amb_night.mp3');
  amb.preload = 'auto';
  amb.loop = true;
  amb.volume = 0.34;

  const SFX_CONFIG = {
    cast: { src: 'sfx_cast.mp3', vol: 0.55 },
    plop: { src: 'sfx_plop.mp3', vol: 0.58 },
    nibble: { src: 'sfx_nibble.mp3', vol: 0.44 },
    bite: { src: 'sfx_bite.mp3', vol: 0.68 },
    catch: { src: 'sfx_catch.mp3', vol: 0.55 },
    snap: { src: 'sfx_snap.mp3', vol: 0.62 }
  };

  const sfxMap = {};
  for (const [k, cfg] of Object.entries(SFX_CONFIG)) {
    const a = new Audio(cfg.src);
    a.preload = 'auto';
    a.volume = cfg.vol;
    sfxMap[k] = a;
  }

  function startAmb() {
    if (muted || !unlocked || document.hidden) return;
    try {
      const p = amb.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_) {}
  }

  function stopAmb() {
    try { amb.pause(); } catch (_) {}
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    startAmb();
  }

  function syncButton() {
    const btn = document.getElementById('soundBtn');
    if (!btn) return;
    btn.textContent = muted ? '🔇' : '🔊';
    btn.setAttribute('aria-label', muted ? '소리 켜기' : '소리 끄기');
  }

  function play(name) {
    if (muted || !unlocked) return;
    const a = sfxMap[name];
    if (!a) return;
    try {
      a.currentTime = 0;
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_) {}
  }

  function toggleMute() {
    unlocked = true;
    muted = !muted;
    try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (_) {}
    if (muted) stopAmb();
    else { startAmb(); play('nibble'); }
    syncButton();
    return muted;
  }

  document.addEventListener('pointerdown', unlock, { passive: true, once: true });
  document.addEventListener('touchstart', unlock, { passive: true, once: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAmb();
    else startAmb();
  });

  window.addEventListener('DOMContentLoaded', () => {
    syncButton();
    const btn = document.getElementById('soundBtn');
    if (btn) btn.addEventListener('click', (e) => { e.stopPropagation(); toggleMute(); });
  });

  window.ResvAudio = {
    play,
    toggleMute,
    isMuted: () => muted,
    syncButton
  };
})();
