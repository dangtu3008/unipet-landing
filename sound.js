// Music and sound effects. Browsers allow sound only after a tap, a click or a key: it starts with the first one.
// The files and the two tables come from tools/audio/make_landing_audio.py.
const LOOP = [.25, 100.2500];
const SFX = { click: [0.100, 1.00], whoosh: [1.250, 1.50], gather: [2.900, 2.60], break: [5.650, 3.60], fire: [9.400, 1.50], water: [11.050, 1.60], grass: [12.800, 1.40], wind: [14.350, 1.90], earth: [16.400, 1.40], ice: [17.950, 1.60], thunder: [19.700, 1.80], light: [21.650, 1.90], dark: [23.700, 1.80], evolve: [25.650, 2.20], card: [28.000, 1.00] };
const Sound = (() => {
  const btn = document.querySelector('#soundBtn'), root = document.documentElement;
  let on = true, ctx, out, song, fx, tune, early, waiting;
  try { on = localStorage.getItem('unipet-sound') !== '0'; } catch { }
  const show = () => { btn.setAttribute('aria-pressed', on); root.classList.toggle('sounding', on && ctx?.state === 'running'); };
  const get = f => fetch('audio/' + f).then(r => { if (!r.ok) throw Error(f); return r.arrayBuffer(); }).then(b => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)));
  function start() {
    if (!ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      ctx = new Ctx(); ctx.onstatechange = show;
      out = ctx.createGain(); out.connect(ctx.destination);
      song = ctx.createGain(); song.gain.value = 0; song.connect(out);
      (early || get('sfx.m4a')).then(b => early ? new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)) : b)
        .then(b => { fx = b; if (waiting && performance.now() - waiting < 400) play('click'); }).catch(() => { });
      get('music.m4a').then(b => {
        tune = ctx.createBufferSource(); tune.buffer = b; tune.loop = true; [tune.loopStart, tune.loopEnd] = LOOP;
        tune.connect(song); tune.start(0, LOOP[0]); song.gain.setTargetAtTime(.5, ctx.currentTime, .9);
      }).catch(() => { });
    }
    out.gain.setTargetAtTime(1, ctx.currentTime, .1);
    ctx.resume().then(show, () => { });
  }
  function toggle() {
    // the first press only wakes the sound up; after that it switches
    on = !(on && ctx?.state === 'running');
    try { localStorage.setItem('unipet-sound', on ? '1' : '0'); } catch { }
    if (on) start(); else { out?.gain.setTargetAtTime(0, ctx.currentTime, .06); setTimeout(() => { if (!on) ctx?.suspend(); }, 350); }
    show();
  }
  // the effects are fetched ahead, so that even the very first press is heard
  addEventListener('load', () => { if (on && !ctx) early = fetch('audio/sfx.m4a').then(r => { if (!r.ok) throw Error('sfx'); return r.arrayBuffer(); }); early?.catch(() => { early = null; }); });
  const wake = e => { if (on && ctx?.state !== 'running' && !e.target.closest?.('#soundBtn')) start(); };
  for (const type of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(type, wake, true);
  document.addEventListener('visibilitychange', () => { if (ctx && on) document.hidden ? ctx.suspend() : ctx.resume(); });
  btn.onclick = toggle; show();
  function play(name) {
    if (on && name === 'click' && !fx) waiting = performance.now();
    if (!on || !fx || ctx.state !== 'running' || !SFX[name]) return;
    const s = ctx.createBufferSource(), v = ctx.createGain(), now = ctx.currentTime;
    s.buffer = fx; if (name === 'click') s.playbackRate.value = .92 + Math.random() * .16;   // no two drops sound the same
    v.gain.value = .4; s.connect(v); v.connect(out); s.start(now, ...SFX[name]);
  }
  return {
    play,
    get state() { return { on, state: ctx?.state, song: song?.gain.value, music: tune?.buffer.duration, fx: fx?.duration }; }
  };
})();
