(function () {
  const MUTE_KEY = 'resv_mute';
  let muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (_) {}

  let unlocked = false;

  // 배경별 앰비언트 1개 <audio> 재사용 (동시 재생 없음 · 같은 배경이면 src 유지)
  const AMB_SRC = { pond: 'amb_night.mp3', valley: 'amb_valley.mp3', river: 'amb_river.mp3' };
  let ambBg = 'pond';
  const amb = new Audio(AMB_SRC.pond);
  amb.preload = 'auto';
  amb.loop = true;
  amb.volume = 1.0; // 파일 자체가 원본의 15% 음량(약 -44dB)으로 줄어 있어 iOS·안드로이드 모두 은은하게 들림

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

  function setAmbient(bg) {
    const next = AMB_SRC[bg] ? bg : 'pond';
    const src = AMB_SRC[next];
    if (ambBg === next && amb.getAttribute('src') === src) { startAmb(); return; }
    ambBg = next;
    if (amb.getAttribute('src') === src) { startAmb(); return; }
    try {
      amb.pause();
      amb.src = src;
      amb.load();
    } catch (_) {}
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
    syncButton,
    setAmbient
  };
})();
