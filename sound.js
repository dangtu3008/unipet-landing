// Music and sound effects. Everything is loaded and decoded when the page opens; where the browser wants a tap, a click or a
// key before any sound, the first one only has to let it go.
// The files and the two tables come from tools/audio/make_landing_audio.py.
const LOOP = [.25, 100.2500];
const SFX = { click: [0.100, 4.80], whoosh: [5.050, 1.50], gather: [6.700, 1.50], break: [8.350, 3.60], evolve: [12.100, 2.20], card: [14.450, 1.00] };
const Sound = (() => {
  const btn = document.querySelector('#soundBtn'), root = document.documentElement;
  let on = true, ctx, out, song, fx, tune, score, waiting, dropped = -1e3, quiet = 0;
  try { on = localStorage.getItem('unipet-sound') !== '0'; } catch { }
  const show = () => { btn.setAttribute('aria-pressed', on); root.classList.toggle('sounding', on && ctx?.state === 'running'); };
  const get = f => fetch('audio/' + f, { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error(f); return r.arrayBuffer(); }).then(b => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)));
  function start() {
    if (!ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      ctx = new Ctx(); ctx.onstatechange = () => { show(); late(); };
      out = ctx.createGain(); out.connect(ctx.destination);
      song = ctx.createGain(); song.gain.value = 0; song.connect(out);
      get('sfx.m4a').then(b => { fx = b; late(); }).catch(() => { });
      get('music.m4a').then(b => {
        score = b; from(LOOP[0]); song.gain.setTargetAtTime(.5, ctx.currentTime, .3);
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
  addEventListener('load', () => { if (on) start(); });
  const wake = e => { if (on && ctx?.state !== 'running' && !e.target.closest?.('#soundBtn')) start(); };
  for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(type, wake, true);
  document.addEventListener('visibilitychange', () => { if (ctx && on) document.hidden ? ctx.suspend() : ctx.resume(); });
  btn.onclick = toggle; show();
  const LOUD = { click: 1.15, gather: 1, break: 1 };
  const HOOK = LOOP[0] + 24 * 4 * 60 / 96;   // bar 25 of the music: its fullest hook, on an F chord like the "break" effect
  // sets the music going from a point of its own, over the end of what was playing
  function from(at) {
    const now = ctx.currentTime, old = tune, s = ctx.createBufferSource(), v = ctx.createGain();
    s.buffer = score; s.loop = true; [s.loopStart, s.loopEnd] = LOOP; s.connect(v); v.connect(song); s.start(now, at);
    if (old) { old.v.gain.setTargetAtTime(0, now, .06); old.s.stop(now + .6); }
    tune = { s, v };
  }
  // the music steps back for a moment, then returns
  function duck(to, hold, fall, rise) {
    const now = ctx.currentTime, g = song.gain;
    if (now < quiet) return;
    if (hold > 1) quiet = now + hold;
    g.cancelScheduledValues(now); g.setTargetAtTime(to, now, fall); g.setTargetAtTime(.5, now + hold, rise);
  }
  // the seal breaks: the tune itself is the climax, a little fuller than usual for its first bars
  function climax() {
    const now = ctx.currentTime, g = song.gain;
    from(HOOK); quiet = now + 2;
    g.cancelScheduledValues(now); g.setTargetAtTime(.64, now, .03); g.setTargetAtTime(.5, now + 6, 2);
  }
  // the very first press comes a moment before the sound is let go: it is heard then
  function late() { if (waiting && fx && ctx.state === 'running') { const w = waiting; waiting = 0; if (performance.now() - w < 600) play('click'); } }
  function play(name) {
    if (!on || !SFX[name]) return;
    if (!fx || ctx?.state !== 'running') { if (name === 'click') waiting = performance.now(); return; }
    // a press that also changes the element is still one drop
    if (name === 'click') { if (performance.now() - dropped < 250) return; dropped = performance.now(); }
    const s = ctx.createBufferSource(), v = ctx.createGain(), now = ctx.currentTime;
    s.buffer = fx; if (name === 'click') s.playbackRate.value = .97 + Math.random() * .06;   // no two drops sound the same
    v.gain.value = LOUD[name] || .4;
    if (score) {
      if (name === 'click') duck(.36, .25, .03, .25);
      if (name === 'gather') duck(.2, 2.5, .25, .6);   // the break follows after 1.12 s
      if (name === 'break') climax();
    }
    s.connect(v); v.connect(out); s.start(now, ...SFX[name]);
  }
  return {
    play,
    get state() { return { on, state: ctx?.state, song: song?.gain.value, music: score?.duration, fx: fx?.duration }; }
  };
})();
