// UniPet landing page. One fixed screen and a film with ten stops: one turn of the wheel (or one swipe, or an arrow key)
// plays the film on to the next stop.
const root = document.documentElement;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const view = root.classList.contains('move') && window.gsap ? makeView($('#view')) : null;
if (!view) root.classList.remove('move');

// id and deep colour; the names and parts are in lang.js
const EL = [['fire', '#7c1f0c'], ['water', '#0c3f7d'], ['grass', '#27500f'], ['wind', '#0b554c'], ['earth', '#5d2f12'], ['ice', '#274282'], ['thunder', '#432273'], ['light', '#8a3a4c'], ['dark', '#30145c']];
const IDS = EL.map(e => e[0]);

// Retry missing element art without moving the selection controls.
document.addEventListener('error', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.matches('#orbs img, #seal img')) return;
  const attempt = Number(img.dataset.retry || 0) + 1;
  if (attempt > 3) return;
  img.dataset.retry = attempt;
  const url = new URL(img.src);
  url.searchParams.set('retry', attempt);
  setTimeout(() => { img.src = url.href; }, 450 * attempt);
}, true);
$('#orbs').innerHTML = EL.map((e, i) => `<label for="el-${e[0]}"><input type="radio" name="el" id="el-${e[0]}" value="${i}"${i ? '' : ' checked'}><img width="64" height="64" src="img/el-${e[0]}.webp" alt=""><span></span></label>`).join('');

// ---------- words, in the visitor's language ----------
let T = TEXT[Lang.now], relayout = fitAll;
const coarse = matchMedia('(pointer:coarse)').matches;
const partsOf = i => T.parts[i].split('|');
const hint = i => { $('#hint').textContent = i === 8 ? T.then : coarse ? T.swipe : T.scroll; };
const nextLabel = stop => { $('#next').textContent = stop === 1 ? T.seal + ' ✦' : T.explore + ' →'; };
function fill(i) {
  $('#elName').textContent = T.el[i];
  $$('#parts dd').forEach((d, n) => d.textContent = partsOf(i)[n]);
  shrink($('#elName'), $('#elName').offsetWidth, $('#who').clientWidth);
}
function words(i) { fill(i); $('#el-' + IDS[i]).checked = true; }
function shrink(e, wide, room) {
  e.style.fontSize = '';
  if (wide > room) e.style.fontSize = parseFloat(getComputedStyle(e).fontSize) * room / wide + 'px';
}
// a title appears word by word
function title(h, text) {
  let gold = false, n = 0;
  h.setAttribute('aria-label', text.replace(/[~|]/g, ''));
  h.innerHTML = text.split(/([ ~|]+)/).map(t => {
    if (/^[ ~|]+$/.test(t)) { gold ||= t.includes('|'); return t.includes(' ') ? ' ' : ''; }
    return t && `<span class="w${gold ? ' g' : ''}" aria-hidden="true" style="--n:${n++}">${t}</span>`;
  }).join('');
}
// Long words get smaller letters instead of leaving the screen. Returns where the words of the nine worlds end.
function fitAll() {
  for (const h of $$('[data-words]')) { h.style.fontSize = ''; shrink(h, Math.max(...[...h.children].map(w => w.offsetWidth)), h.clientWidth); }
  const dl = $('#parts'), all = IDS.map((_, i) => i);
  dl.style.zoom = '';
  const r = document.createRange(), wide = d => { r.selectNodeContents(d); return r.getBoundingClientRect().width; };
  dl.style.setProperty('--slot', Math.max(...$$('#parts dt').map(wide)) + 9 + 'px');
  const over = Math.max(...all.map(i => { fill(i); return dl.scrollWidth / dl.clientWidth; }));
  if (over > 1) dl.style.zoom = Math.max(.76, .99 / over);
  const end = Math.max(...all.map(i => { $('#elName').style.fontSize = ''; fill(i); return $('#who').getBoundingClientRect().bottom; }));
  $('#elName').style.fontSize = ''; fill(+$('#orbs input:checked').value);
  return end;
}
function speak(code) {
  Lang.use(code); T = TEXT[code];
  const put = (q, text) => { $(q).textContent = text; }, each = (q, list) => $$(q).forEach((e, i) => { e.textContent = list[i]; });
  document.title = T.title; $('meta[name=description]').content = T.desc;
  $('.brand img').alt = T.home; $('#view').setAttribute('aria-label', T.title);
  each('.bar nav a', T.nav); put('.kicker', T.kicker); title($('h1'), T.h1); put('.title p', T.intro);
  put('#awaken', '✦ \u00a0 ' + T.seal); $('.cue span').firstChild.data = T.cue; put('.s2', T.s2); put('.s3', T.s3);
  put('.who h2', T.which); each('#parts dt', T.slots); put('.who small', T.note); each('#orbs label span', T.el); $('#orbs').setAttribute('aria-label', T.nav[0]);
  hint(+$('#orbs input:checked').value);
  put('.up h2', T.grow); put('.lv small', T.level); each('#steps h3', T.ages.map(a => a[0])); each('#steps li>p', T.ages.map(a => a[1]));
  const fire = partsOf(0), left = T.otherParts || [fire[1], fire[3]], names = [fire[0], left[0], fire[2], left[1]];
  $$('.branch span').forEach((e, i) => { e.textContent = names[i]; }); $$('.branch').forEach(e => e.setAttribute('aria-label', T.grow));
  put('.games h2', T.four); $('#pager').setAttribute('aria-label', T.four);
  $$('.game').forEach((g, i) => { title(g.querySelector('h3'), T.games[i][0]); g.querySelector('p').textContent = T.games[i][1]; });
  put('.bye h2', T.bye); put('.bye .tag', T.tag); put('.foot p', T.foot);
  $('#prevPage').setAttribute('aria-label', T.prev); $('#nextPage').setAttribute('aria-label', T.next);
  $$('#levels button').forEach(e => e.setAttribute('aria-label', T.level + ' ' + e.textContent));
  $$('#pager button').forEach((e, i) => e.setAttribute('aria-label', T.games[i][0].replace(/~/g, '')));
  nextLabel(+root.dataset.stop);
  $('#soundBtn').setAttribute('aria-label', T.sound); $('#soundBtn').title = T.sound;
  $('#langBtn').setAttribute('aria-label', `${T.lang}: ${T.own}`); $('#langBtn').title = T.lang; $('#langs').setAttribute('aria-label', T.lang);
  $$('#langs button').forEach(e => e.setAttribute('aria-pressed', e.value === code));
  relayout();
}

// the globe and its list
const langs = $('#langs'), langBtn = $('#langBtn');
const openLangs = on => { langs.hidden = !on; langBtn.setAttribute('aria-expanded', on); };
for (const code in TEXT) {
  const b = document.createElement('button');
  b.value = code; b.lang = code; b.textContent = TEXT[code].own;
  b.onclick = () => { try { localStorage.setItem('unipet-lang', code); } catch { } openLangs(false); langBtn.focus({ preventScroll: true }); speak(code); };
  langs.append(b);
}
langBtn.onclick = () => openLangs(langs.hidden);
addEventListener('pointerdown', e => { if (!e.target.closest('#langs,#langBtn')) openLangs(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !langs.hidden) { openLangs(false); langBtn.focus(); } });
speak(Lang.now);
document.fonts?.addEventListener('loadingdone', () => relayout());

// The store pages. Empty = the button does nothing yet; paste the address once the store has approved the game.
const STORES = { googlePlay: '', appStore: '' };
// the pair stands under the farewell, and on wide screens under the title too
$('.title').append($('.get').cloneNode(true));
for (const [id, url] of Object.entries(STORES)) if (url) for (const a of $$(`[data-store=${id}]`)) {
  a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.removeAttribute('aria-disabled');
}
// every press of a button is a drop of water (a label also sends a second click, from its own input)
addEventListener('click', e => { if (e.target.closest?.('button,a[href],label') && !e.target.matches('input')) Sound.play('click'); });

// ---------- still version ----------
if (!view) {
  $('#stillcat').src = 'img/cat_fire.webp';
  $$('[data-still]').forEach(e => { const im = new Image(); im.src = `img/${e.dataset.still}.webp`; im.alt = ''; im.className = 'still'; e.prepend(im); });
  $('#orbs').addEventListener('change', e => { const i = +e.target.value; words(i); $('.worlds .still').src = `img/stage_${IDS[i]}.webp`; $('#stillcat').src = `img/cat_${IDS[i]}.webp`; });
}

if (view) film();
function film() {
  const clamp = gsap.utils.clamp, unit = gsap.utils.clamp(0, 1), hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
  // where each scene starts on the film, and its stops: [place, seconds to get there]
  const AT = { gate: 0, worlds: 2.7, grow: 3.7, games: 4.7, rest: 8.7 };
  const STOPS = [[0, 1.6], [1.27, 1.9], [2.1, 2.2], [3.3, 2.1], [4.2, 1], [5.2, 1], [6.2, 1], [7.2, 1], [8.2, 1], [9.2, 1]];
  const MODES = ['survival', 'tower', 'runner', 'gems'];
  // where the middle of the terrace is in each stage picture: the pet's feet go there
  const PLUM = [.17, .08, .19], SPOT = {
    stage_evo: { x: .665, y: .69 } };

  // Artwork registration in 960 x 600 reference coordinates: centre, top surface, diameter, front rim.
  // Last two values locate the paws in the transparent 1240 x 773 sprite.
  const anchors = {
    fire: [602,423,510,454,574,745], water: [595,420,596,448,577,742],
    grass: [601,443,509,477,575,742], wind: [598,417,554,445,576,745],
    earth: [600,417,554,441,582,745], ice: [598,409,586,438,579,745],
    thunder: [600,430,620,466,579,742], light: [599,430,542,462,580,742],
    dark: [596,443,544,476,578,742]
  };
  for (const [id,[cx,cy,diameter,rim]] of Object.entries(anchors)) {
    SPOT['stage_'+id] = {x:cx/960,y:cy/600, diameter:diameter/960, depth:(rim-cy)/600};
  }
  // ---------- petals, embers, bursts ----------
  const cv = $('#petals'), cx = cv.getContext('2d'), rnd = (a, b) => a + Math.random() * (b - a);
  const PINK = ['#ffc4d3', '#ff9dba', '#ffe1e6', '#f77fa5'];
  let W = 1, H = 1, bits = [], air = [], kind = 'petal', embers = 0, canvasDirty = false;
  function petal(p, o, to = cx) {
    const cx = to;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(p.s, p.s * (.45 + .55 * Math.abs(Math.cos(p.f))));
    cx.globalAlpha = o; cx.fillStyle = p.c; cx.beginPath();
    if (p.thorn) { cx.moveTo(0, -1.3); cx.quadraticCurveTo(.7, .2, .35, 1); cx.lineTo(-.45, .9); }
    else { cx.moveTo(0, 1); cx.bezierCurveTo(-1.1, .3, -.9, -.9, -.18, -1); cx.lineTo(0, -.72); cx.lineTo(.18, -1); cx.bezierCurveTo(.9, -.9, 1.1, .3, 0, 1); }
    cx.fill(); cx.restore();
  }
  function seed(p, any) {
    const near = Math.random();
    return Object.assign(p, { x: rnd(-60, W + 60), y: any ? rnd(0, H) : -20, r: rnd(0, 6), f: rnd(0, 6), near, s: 5 + near * near * 14, o: .55 + near * .4, c: PINK[Math.random() * 4 | 0], v: 24 + near * 60 });
  }
  function puff(x, y, n, c, thorn) {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, 6.28), v = rnd(140, thorn ? 900 : 480), th = thorn && i % 2;
      air.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, r: a, f: a, s: rnd(4, thorn ? 20 : 11), c: th ? '#7d3aa0' : c ? c[i % c.length] : PINK[i % 4], thorn: th, life: rnd(.7, 1.6) });
    }
  }
  // Paint each blossom once. The browser animates its transform independently
  // of WebGL and the burst canvas, including during scene changes.
  function blossomField(){
    const layer = $('#blossoms'), count = view.lite ? 8 : W < 700 ? 17 : 33;
    layer.replaceChildren();
    for(let i=0;i<count;i++){
      const near = Math.random(), width = 9 + near*near*23;
      const tile = document.createElement('canvas');
      tile.width = tile.height = 80;
      tile.style.width = tile.style.height = width+'px';
      tile.style.opacity = .48 + near*.44;
      petal({x:40,y:40,r:0,f:0,s:36,c:PINK[i%4]},1,tile.getContext('2d'));
      layer.append(tile);
      const start = rnd(-.16,.96)*W, drift = rnd(.09,.30)*H;
      const fall = H+92, duration = 1000*fall/(32+near*47);
      const phase=rnd(0,6.28), sway=rnd(12,32), spin=rnd(.38,.92)*(i%2?1:-1);
      const frames=Array.from({length:97},(_,k)=>{
        const u=k/96, t=u*duration/1000, wave=t*1.12+phase;
        const x=start+drift*u+sway*Math.sin(wave)+9*Math.sin(wave*.54);
        const y=-46+fall*u+5*Math.sin(1.8*wave);
        const angle=phase+t*spin+.56*Math.sin(wave);
        const fold=.69+.31*Math.sin(wave*1.71);
        return {transform:'translate3d('+x+'px,'+y+'px,0) rotate('+angle+'rad) scaleY('+fold+')'};
      });
      tile.animate(frames,{duration,iterations:Infinity,delay:-duration*(i+Math.random())/count,easing:'linear'});
    }
  }
  function dust(ms, dt) {
    if (!air.length && kind !== 'ember' && embers <= .02) {
      if (canvasDirty) cx.clearRect(0,0,W,H);
      canvasDirty = false;
      return;
    }
    canvasDirty = true;
    cx.clearRect(0, 0, W, H);
    embers += ((kind === 'ember') - embers) * Math.min(1, dt * 3);

    for (const p of bits) {
      p.y += p.v * dt; p.x += (18 + p.near * 26 + Math.sin(ms / 900 + p.r) * 30) * dt;
      p.r += dt * (.5 + p.near); p.f += dt * 1.6;
      if (p.y > H + 30 || p.x > W + 70) seed(p); else if (p.y < -70) p.y = H + 20;

      if (embers > .02) {
        cx.globalAlpha = embers * p.o * (.55 + .45 * Math.sin(ms / 160 + p.f * 9)); cx.fillStyle = p.near > .5 ? '#ffcf6b' : '#ff8a4c';
        cx.beginPath(); cx.arc(p.x, H - p.y, p.s * .2 + .8, 0, 7); cx.fill();
      }
    }
    air = air.filter(p => (p.life -= dt) > 0);
    for (const p of air) {
      p.vy += 420 * dt; p.vx *= Math.exp(-.91*dt); p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 5; p.f += dt * 5;
      petal(p, Math.min(1, p.life * 1.6));
    }
    cx.globalAlpha = 1;
  }

  $('#seal').innerHTML = EL.map((e, i) => `<img style="--i:${i}" src="img/el-${e[0]}.webp" alt="">`).join('');

  // ---------- the opening, 0..100 over its stretch of the film ----------
  const g = gsap.timeline({ paused: true, defaults: { ease: 'none' } }), G = view.G;
  gsap.set('.say', { opacity: 0 }); gsap.set('.flash', { opacity: 0 });
  const say = (s, a, b) => g.fromTo(s, { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 6, ease: 'power2.out', immediateRender: false }, a).to(s, { opacity: 0, y: -34, duration: 5, ease: 'power1.in' }, b);
  g.to('.title', { opacity: 0, y: -80, duration: 11, ease: 'power1.in' }, 1).to('.cue', { opacity: 0, duration: 5 }, 0)
    .to(G, { tree: 1, duration: 36, ease: 'power1.in' }, 0).to(G, { bank: 1, duration: 40, ease: 'power1.in' }, 0)
    .to(G, { ruin: 1.2, duration: 100 }, 0).to(G, { bg: 1.2, duration: 100 }, 0)
    .to(G, { deer: 1.02, duration: 60, ease: 'sine.inOut' }, 0).to(G, { kid: .96, kidY: .035, duration: 30, ease: 'sine.inOut' }, 4);
  say('.s2', 33, 51);
  g.fromTo('#seal', { '--d': 1.1, '--a': '-120deg', opacity: 0 }, { '--d': .3, '--a': '60deg', opacity: 1, duration: 24, ease: 'power3.out', immediateRender: false }, 29)
    .to('#seal', { '--d': 0, '--a': '240deg', duration: 7, ease: 'power2.in' }, 53).to('#seal', { opacity: 0, duration: .8 }, 59.4)
    .to(G, { shake: 1, duration: .6, repeat: 11, yoyo: true }, 52.6)
    .fromTo('.flash', { scale: 0, opacity: 0 }, { scale: 1.4, opacity: 1, duration: 2.4, ease: 'power2.in', immediateRender: false }, 58).to('.flash', { scale: 2.4, opacity: 0, duration: 10, ease: 'power1.out' }, 60.4)
    .to(G, { free: 1, duration: 1.5 }, 59.8).to(G, { flood: 1, duration: 19, ease: 'power1.inOut' }, 59.8)
    .to(G, { deer: 1.1, duration: 38 }, 62);
  say('.s3', 66, 84);
  g.to({}, { duration: .1 }, 99.9);
  gsap.set('#seal', { opacity: 0 });

  // ---------- the pet on its terrace ----------
  const pets = {}, box = $('#pet');
  [...IDS.map(i => 'cat_' + i), 'evo_1', 'evo_2', 'evo_2b', 'evo_3', 'evo_3b', 'evo_4'].forEach(n => { const im = new Image(); im.alt = ''; im.decoding = 'async'; im.onerror = () => { const u = im.src; if ((im.tries = (im.tries || 0) + 1) < 5) setTimeout(() => { im.src = ''; im.src = u; }, 1500); }; box.append(im); pets[n] = im; });
  for (const [id, a] of Object.entries(anchors)) {
    const img = pets['cat_'+id];
    img.style.left = -a[4] * 1000 / 1240 + 'px';
    img.style.top = -a[5] * 623.5 / 773 + 'px';
  }
  // the ages were painted over the fire kitten: hung from the same point, one pet melts into the next in place
  for (const n in pets) if (n.startsWith('evo_')) { pets[n].style.left = pets.cat_fire.style.left; pets[n].style.top = pets.cat_fire.style.top; }
  const spot = { x: 0, y: 0, w: 0, set: false }, glide = { from: null, t: 1, kind: null };
  let pet = null;
  function wear(name, burst) {
    if (name === pet) return;
    // between the nine worlds and the ages: a longer melt, and both pets change size together (the first age is painted at .88)
    const far = pet && name && pet.slice(0, 3) !== name.slice(0, 3), small = { evo_1: .88, evo_2: .92, evo_2b: .92, evo_3: .96, evo_3b: .96 };
    const a = small[pet] || 1, b = small[name] || 1, old = pets[pet], im = pets[name]; pet = name;
    gsap.killTweensOf(Object.values(pets)); gsap.set(Object.values(pets), { scale: 1 });
    if (far) {
      gsap.set([old, im], { transformOrigin: '46.3% 96.1%' });
      gsap.fromTo(old, { scale: 1 }, { scale: b / a, duration: .9, ease: 'sine.inOut' });
      gsap.fromTo(im, { scale: a / b }, { scale: 1, duration: .9, ease: 'sine.inOut' });
    }
    for (const o of Object.values(pets)) if (o !== old && o !== im) gsap.set(o, { opacity: 0, visibility: 'hidden' });
    // the new one fades in on top of the old one in the very same place, then the old one goes: no jump, no gap
    if (old) { gsap.set(old, { zIndex: 1 }); gsap.to(old, { opacity: 0, duration: far ? .5 : .34, delay: far ? .4 : im ? .12 : 0, ease: 'sine.inOut', onComplete: () => gsap.set(old, { visibility: 'hidden' }) }); }
    if (!im) return;
    gsap.set(im, { visibility: 'visible', zIndex: 2 });
    gsap.fromTo(im, { opacity: 0 }, { opacity: 1, duration: far ? .7 : .44, ease: 'sine.inOut' });

    if (burst) puff(spot.x, spot.y - spot.w * .22, W < 700 ? 16 : 28, burst);
  }

  // ---------- scenes ----------
  const portrait = () => W < H * .9;
  let scene = '', el = -1, mode = -1, stage = -1, col = PLUM, last = 0, cur = 0, stop = 0, started = false, slow = 0;
  const veil = { phase: 1 };
  // the same point of the screen for all ten terraces; the pictures overlap the screen a little more, to have room for that
  const focus = n => ({ ...SPOT[n], over: 1.085, ...(portrait() ? { tx: .5, ty: H < 640 ? (n === 'stage_evo' ? .76 : .66) : .71 } : { tx: .655, ty: .735 }) });
  // on a tall phone the pictures fill the upper part and melt into the plum below, where the words are
  const modeAt = () => portrait() ? { x: [.7, .72, .64, .68][Math.max(mode, 0)], y: 0, tx: .5, ty: 0, fit: [.7, .72, .68, .58][Math.max(mode, 0)] } : { x: .7, y: .3, tx: .7, ty: .3 };
  const endAt = () => portrait() ? { x: .47, y: 0, tx: .5, ty: 0, fit: .61 } : { x: .52, y: .93, tx: .5, ty: .79, up: 1 };   // wide: the sleeping faces stay above the words
  const from = () => [spot.x / W || .6, (spot.y - spot.w * .2) / H || .6];
  const go = (name, f) => { if (view.now !== name) { if (view.ready(name)) view.show(name, f, fogged() < .08, from()); else view.load(name).catch(() => {}); } };
  // The pet comes when its own terrace is on screen. A pet already there changes in place.
  const dress = (stage, name, burst) => { if (view.now === stage && (pet || view.mix > .52)) wear(name, burst); };
  // A signed sweep covers the scene at zero. Both halves travel in the same direction.
  const sweep = () => veil.phase < 1 ? veil.phase : clamp(-1, 1, (cur-AT.worlds)/.49);
  const fogged = () => Math.abs(sweep());

  // the nine worlds and the four ages play by themselves while their scene is on
  let selectedLevel = null;
  const levels = [5, 15, 25, 40];
  const levelButtons = levels.map((level, i) => {
    const button = document.createElement('button');
    button.textContent = level;
    button.setAttribute('aria-label', T.level + ' ' + level);
    button.onclick = () => { selectedLevel = i; };
    $('#levels').append(button);
    return button;
  });
  // at two of the ages the visitor picks one of two branches, and the big pet shows it
  const other = [false, false, false, false];
  $$('.branch').forEach((box, i) => box.querySelectorAll('button').forEach((button, k, both) => {
    button.onclick = () => { other[i + 1] = !!k; selectedLevel = i + 1; both.forEach((b, n) => b.setAttribute('aria-pressed', n === k)); };
  }));
  let world = 0, age = 0, labelTransition;

  function step(dt = 0) {
    const s = cur < AT.worlds ? 'gate' : cur < AT.grow ? 'worlds' : cur < AT.games ? 'grow' : cur < AT.rest ? 'games' : 'rest';
    if (s !== scene) {
      scene = s; root.dataset.scene = s; $('#orbs').disabled = s !== 'worlds';
      kind = { gate: 'petal', worlds: 'none', grow: 'ember', games: 'petal', rest: 'petal' }[s];
      mode = -1; $$('.game.on, #steps .on').forEach(x => x.classList.remove('on'));
      if (s === 'grow') { age = 0; stage = -1; selectedLevel = null; }
      $$('.scene').forEach(x => x.classList.toggle('on', x.dataset.scene === s));
    }
    const was = g.time(), now = unit(cur / AT.worlds) * 100;
    g.time(now);
    if (s === 'gate' && now - was < 12) for (const [name, at] of [['gather', 29], ['break', 59.4]]) if (was < at && now >= at) Sound.play(name);
    if (s === 'gate') { go('gate'); wear(null); col = PLUM; }
    if (s === 'worlds') {
      const i = world, id = IDS[i];
      if (i !== el) {
        const first = el < 0; el = i; if (!first) Sound.play('click');   // the elements change with a drop of water too
        labelTransition?.kill();
        $('#count').textContent = (i+1) + ' / 9';
        hint(i);
        labelTransition = gsap.timeline().to('#who .v', { opacity: 0, duration: first ? 0 : .12, stagger: 0, ease: 'sine.in' }).add(() => words(i))
          .fromTo('#who .v', { opacity: 0 }, { opacity: 1, duration: .25, stagger: .015, ease: 'power3.out' });
      }
      col = hex(EL[i][1]); go('stage_' + id, focus('stage_' + id)); dress('stage_' + id, 'cat_' + id, [EL[i][1], '#fff', '#ffe6b0']);
    }
    if (s === 'grow') {
      const LV = levels, f = selectedLevel === null ? Math.min(3.999, (age += dt) / 3.6) : selectedLevel + .5, i = f | 0, a = i ? LV[i - 1] : 1, c = unit((f - i) / .35);
      $('#lv').textContent = Math.round(a + (LV[i] - a) * c);
      const n = c < 1 ? Math.max(0, i - 1) : i;
      if (n !== stage) {
        const up = n > stage; stage = n;
        levelButtons.forEach((b,k) => b.setAttribute('aria-pressed', k === n));
        $$('#steps li').forEach((x, k) => x.classList.toggle('on', k === n));
        if (up && n) Sound.play('evolve');
        if (up && n) gsap.fromTo('.halo', { x: spot.x, y: spot.y - spot.w * .2, scale: .3, opacity: 1 }, { scale: 4.5, opacity: 0, duration: 1.2, ease: 'power2.out' });
      }
      col = PLUM; go('stage_evo', focus('stage_evo')); dress('stage_evo', 'evo_' + (n + 1) + (other[n] ? 'b' : ''), ['#ffcf6b', '#ff9a4c', '#fff2c8']);
    }
    if (s === 'games') {
      const i = clamp(0, 3, cur - AT.games | 0);
      if (i !== mode) { mode = i; $$('.game').forEach((x, k) => x.classList.toggle('on', k === i)); }
      col = PLUM; go('mode_' + MODES[i], modeAt()); wear(null);
    }
    if (s === 'rest') { col = PLUM; go('ending', endAt()); wear(null); }
  }

  // a weak machine: no blurred words, fewer petals, a still camera, the valley at half the frames; only then fewer pixels
  function lighten() { view.lite = true; root.classList.add('lite'); if (W > 1) { blossomField(); fog.size(W, H); } }
  if (navigator.deviceMemory <= 4 && coarse) lighten();

  // ---------- one loop for everything ----------
  let worldTextEnd = 0, lean = 0, leanTo = 0, textEnd = 0;
  if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', e => { leanTo = e.clientX / innerWidth * 2 - 1; });
  function frame(ms) {
    const real = (ms - last) / 1000, dt = Math.min(.05, real); last = ms;
    lean += (leanTo - lean) * Math.min(1, dt * 4);
    step(dt);
    // shade behind the words: left, top, bottom
    const p = portrait(), S = { gate: p ? [0, 0, .95] : [.8, 0, .35], worlds: p ? [0, .92, .8] : [.95, 0, .5], grow: p ? [0, .8, .9] : [.8, 0, .4], games: p ? [0, .3, 1] : [.88, 0, .35], rest: [0, 0, p ? 1 : .85] }[scene];
    const fade = scene === 'gate' ? 1 - unit(cur / AT.worlds * 7) : 1, q = Math.min(1, dt * 2.4);
    for (let i = 0; i < 3; i++) { view.amt[i] += (S[i] * fade - view.amt[i]) * q; view.col[i] += (col[i] - view.col[i]) * q; }
    const fit = (scene === 'games' ? modeAt() : scene === 'rest' ? endAt() : {}).fit;
    view.low += ((fit ? fit * 1.09 : 1) - view.low) * q;
    view.tint += ((scene === 'worlds') - view.tint) * q;
    const zoom = view.lite ? 1.015 : 1.015 + .015 * Math.sin(ms / 6000);
    view.frame(ms, dt, lean, zoom);
    const at = SPOT[view.now];
    if (at) {
      // a new kind of place: the pet walks over smoothly from where it stood, it never jumps
      const kind = !!at.diameter;
      if (kind !== glide.kind) { glide.from = pet && glide.kind !== null ? { x: spot.x, y: spot.y, w: spot.w } : null; glide.t = 0; glide.kind = kind; spot.set = false; }
      if (at.diameter) {
        const f = focus(view.now);
        spot.x = W*f.tx; spot.y = H*f.ty;
        spot.w = Math.min(H*.87, W*(p ? 1.10 : .62), p ? Math.max(1,spot.y-worldTextEnd)/.59 : H);
        spot.set = false;
      } else {
      const r = view.place(focus(view.now), zoom, lean), x = r.x + at.x * r.w, y = r.y + at.y * r.h, w = Math.min(H * .87, W * (p ? 1.2 : .62), (y - (p ? textEnd : H * .035)) / .58), k = spot.set && pet ? Math.min(1, dt * 9) : 1;
      spot.x += (x - spot.x) * k; spot.y += (y - spot.y) * k; spot.w += (w - spot.w) * k; spot.set = true;
      }
      if (glide.from) {
        glide.t = Math.min(1, glide.t + dt / 1.1);
        const e = glide.t * glide.t * (3 - 2 * glide.t), f = glide.from;
        for (const n of ['x', 'y', 'w']) spot[n] = f[n] + (spot[n] - f[n]) * e;
        spot.set = false; if (glide.t === 1) glide.from = null;
      }
      box.style.transform = `translate3d(${spot.x}px,${spot.y}px,0) scale(${spot.w / 1000})`;
    }
    box.classList.toggle('on', !!pet);
    dust(ms, dt); fog.frame(ms, sweep());
    // a machine that cannot keep up gets a lighter picture
    if (started && document.visibilityState === 'visible') { slow = real > .028 && real < .2 ? slow + 1 : Math.max(0, slow - .5); if (slow > 36) { slow = 0; if (view.lite) view.lower(); else lighten(); } }
    requestAnimationFrame(frame);
  }

  // ---------- size and scroll ----------
  const fog = makeFog($('#fog')), scr = $('#screen');
  const room = () => { worldTextEnd = fitAll() + 15; textEnd = Math.max(worldTextEnd - 7, $('.up').getBoundingClientRect().bottom + 8); };
  relayout = room;
  document.fonts?.ready.then(room);
  function size() {
    const w = scr.clientWidth, h = scr.clientHeight;
    if (w === W && Math.abs(h - H) < 2) return;
    const rebuild = w !== W || Math.abs(h-H)>120;
    W = w; H = h; if(rebuild) blossomField(); const k = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = W * k; cv.height = H * k; cx.setTransform(k, 0, 0, k, 0, 0);
    view.size(W, H); fog.size(W, H); spot.set = false; room();
    if (view.now !== 'gate') { const n = view.now; view.show(n, SPOT[n] ? focus(n) : n === 'ending' ? endAt() : modeAt(), true); }
  }
  size(); addEventListener('resize', size);
  bits = Array.from({ length: W < 700 ? 18 : 38 }, () => seed({}, true));

  const film = { u: 0 };
  let busy = 0, transition;
  function play(n) {
    n = clamp(0, STOPS.length - 1, n);
    if (n === stop || performance.now() < busy) return;
    if (n===9 || stop===9) { jump(n); return; }
    if (stop === 3 && Math.abs(n-stop) === 1) {
      const next = world + n-stop;
      if (next >= 0 && next < IDS.length) {
        world = next;
        busy = performance.now() + 420;
        return;
      }
    }
    if (n === 3) world = stop > 3 ? IDS.length-1 : 0;
    transition?.kill(); veil.phase = 1; Sound.play(n > 5 && stop > 4 ? 'card' : 'whoosh');
    const back = n < stop, secs = n === 2 && stop === 0 ? 3.7 : STOPS[back ? n + 1 : n][1] * (back ? .7 : 1);
    stop = n; controls(); busy = performance.now() + (secs > 1 ? secs * 700 : 950); film.u = cur;
    gsap.to(film, { u: STOPS[n][0], duration: secs, ease: secs <= 1 ? 'power2.out' : 'sine.inOut', overwrite: true, onUpdate() { cur = film.u; }, onComplete() { if (stop === 1 || stop === 2) $("#next").hidden = false; } });
  }
  // a trackpad keeps sending small moves long after the finger has left: only real pushes count
  let push = 0, lastPush = 0;
  addEventListener('wheel', e => {
    if (e.ctrlKey || !started || e.target.closest('#langs')) return;
    const way = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY, d = e.deltaMode ? way * 34 : way, now = performance.now();
    if (now - lastPush > 220 || d * push < 0 || now < busy) push = 0;
    lastPush = now;
    if (now < busy) return;
    push += d;
    if (Math.abs(push) > 36) { play(stop + Math.sign(push)); push = 0; }
  }, { passive: true });
  // the arrows and a drag wait for the running scene change, so no press is lost
  let queued;
  const turn = d => { clearTimeout(queued); queued = setTimeout(() => play(stop + d), Math.max(0, busy - performance.now())); };
  // sideways in the evolution scene goes through the four ages first, then on to the next scene
  const aside = d => { const to = stage + d; if (stop === 4 && scene === 'grow' && to >= 0 && to < levels.length) selectedLevel = to; else turn(d); };
  $('#prevPage').onclick = () => turn(-1);
  $('#nextPage').onclick = () => turn(1);
  // Dragging sideways, with the mouse or a finger, turns the page like a photo album: the scene follows the hand a little
  // and turns on release. It also grows a little, so its edges stay outside the screen. A swipe up or down turns at once.
  const pull = { x: 0 }, moved = [$('#view'), box], texts = $$('.scene');
  const follow = () => {
    const s = 1 + 2 * Math.abs(pull.x) / W, x = pull.x + (1 - s) * W / 2, y = (1 - s) * H / 2;
    moved.forEach(e => { e.style.translate = `${x}px ${y}px`; e.style.scale = s; });
    texts.forEach(e => { e.style.translate = pull.x * .6 + 'px'; });
  };
  let drag = null, dragged = false;
  function drop(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { side, x, at } = drag, d = e.clientX - x;
    drag = null; root.classList.remove('drag');
    if (!side) return;
    gsap.to(pull, { x: 0, duration: .8, ease: 'power3.out', onUpdate: follow });
    if (e.type === 'pointerup' && (Math.abs(d) > Math.min(110, W * .16) || Math.abs(d) > 28 && performance.now() - at < 260)) aside(-Math.sign(d));
  }
  addEventListener('pointerdown', e => {
    dragged = false;
    if (drag) { if (e.pointerId !== drag.id) drop({ pointerId: drag.id, clientX: drag.x }); return; }   // a second finger: zooming
    if (!started || e.button || e.target.closest('.bar')) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now(), side: false };
  });
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const x = e.clientX - drag.x, y = e.clientY - drag.y;
    if (!drag.side) {
      if (Math.abs(y) > 34 && Math.abs(y) > Math.abs(x)) { drag = null; dragged = true; play(stop - Math.sign(y)); return; }
      if (Math.abs(x) < 9 || Math.abs(x) <= Math.abs(y)) return;
      drag.side = dragged = true; root.classList.add('drag'); gsap.killTweensOf(pull); scr.setPointerCapture(e.pointerId);
    }
    const end = stop === 0 && x > 0 || stop === STOPS.length - 1 && x < 0;   // nothing further that way: it only gives a little
    pull.x = W * (end ? .02 : .075) * Math.tanh(x / W * 4); follow();
  });
  addEventListener('pointerup', e => { drop(e); drag = null; setTimeout(() => { dragged = false; }); }); addEventListener('pointercancel', drop);
  addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
  addEventListener('dragstart', e => e.preventDefault());
  addEventListener('keydown', e => {
    if (!started || e.target.closest('input,#langs') || (e.key === ' ' && e.target.closest('button')) || e.ctrlKey || e.metaKey || e.altKey) return;
    const to = { ArrowRight: stop + 1, ArrowLeft: stop - 1, ArrowDown: stop + 1, PageDown: stop + 1, ' ': stop + 1, ArrowUp: stop - 1, PageUp: stop - 1, Home: 0, End: 9 }[e.key];
    if (to !== undefined && !(e.key === ' ' && e.target.closest('a'))) { e.preventDefault(); Math.abs(to - stop) > 1 ? jump(to) : play(to); }
  });

  // the menu goes through the fog instead of racing past every scene
  const jump = n => {
    if (n === stop) return;
    Sound.play('whoosh');
    transition?.kill(); gsap.killTweensOf(film); stop = n; controls(); busy = performance.now() + 1200;
    const target = n===9 ? 'ending' : n===8 ? 'mode_gems' : null;
    const ready = target && !view.ready(target) ? view.load(target).catch(()=>{}) : null;
    // If a second link is pressed midway, continue from the current coverage.
    if (veil.phase === 1) veil.phase = n===8 && scene==="rest" ? .9999 : -1;
    // A second click can reverse the current bank without teleporting it.
    const exitSide = veil.phase > 0 ? -1 : 1;
    transition = gsap.timeline().to(veil, { phase: 0, duration: .56 * Math.abs(veil.phase), ease: 'sine.in' })
      .add(() => {
        const active = transition;
        const swap = () => {
          if (transition !== active) return;
          cur = STOPS[n][0];
          step();
          busy = performance.now()+700;
          if (active.paused()) active.play();
        };
        if (ready && !view.ready(target)) {
          active.pause();
          Promise.race([ready,wait(1500)]).then(swap);
        } else swap();
      }).to(veil, { phase: exitSide, duration: .80, ease: 'sine.out', onComplete(){veil.phase=1} }, '<');
  };
  const PLACE = { '#top': 0, '#he': 3, '#lon': 4, '#choi': 5 };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); jump(PLACE[a.getAttribute('href')]); }));
  $('#orbs').addEventListener('change', e => { world = +e.target.value; });

  const pages = $$('.game').map((game,i) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', T.games[i][0].replace(/~/g, ''));
    button.addEventListener('click', () => jump(5+i));
    $('#pager').append(button);
    return button;
  });
  function controls() {
    root.dataset.stop = stop;
    $('#awaken').disabled = stop !== 0;
    $('#prevPage').disabled = stop === 0; $('#nextPage').disabled = stop === STOPS.length - 1;
    $('#next').hidden = true;
    nextLabel(stop);
    pages.forEach((button,i) => button.setAttribute('aria-pressed', i+5 === stop));
    $$('.bar nav a').forEach((link,i) => {
      if ([3,4,5][i] === Math.min(stop,5) && stop < 9) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  $('#awaken').onclick = () => play(2);
  $('#next').onclick = () => play(stop+1);
  // The paw stays small while a single feathered aperture reveals the valley.
  const vc = $('#veil'), vx = vc.getContext('2d'), kv = Math.min(devicePixelRatio || 1, 1.5);
  vc.width = W * kv; vc.height = H * kv;
  const PAD = new Path2D('M0-14C20-14 41 5 43 21C45 39 30 46 17 40C7 36-7 36-17 40C-30 46-45 39-43 21C-41 5-20-14 0-14Z');
  const TOES = [[-46, -9, -.5], [-18.5, -38, -.16], [18.5, -38, .16], [46, -9, .5]];
  const intro = { fill: 0, reveal: 0 };
  // the whole paw around (0,0), one unit = 1/120 of its width
  function drawPaw(toes, pad) {
    vx.save(); vx.scale(pad, pad); vx.fill(PAD); vx.restore();
    TOES.forEach(([x, y, a], i) => { if (toes[i] > .01) { vx.save(); vx.translate(x, y); vx.rotate(a); vx.scale(toes[i], toes[i]); vx.beginPath(); vx.ellipse(0, 0, 13.5, 18.5, 0, 0, 7); vx.fill(); vx.restore(); } });
  }
  function curtain(t) {
    vx.setTransform(kv, 0, 0, kv, 0, 0); vx.globalCompositeOperation = 'source-over'; vx.globalAlpha = 1; vx.clearRect(0, 0, W, H);
    if (vc.width !== Math.floor(W*kv) || vc.height !== Math.floor(H*kv)) {
      vc.width = W*kv; vc.height = H*kv; vx.setTransform(kv,0,0,kv,0,0);
    }
    const p = intro.reveal, r = Math.min(72, W*.125, H*.095), R = Math.hypot(W,H)*.5;
    vx.translate(W/2,H/2);
    const sky = vx.createRadialGradient(0,0,0,0,0,R);
    sky.addColorStop(0,'#fffdf5'); sky.addColorStop(.52,'#fff2e9'); sky.addColorStop(1,'#f0d6e7');
    vx.fillStyle = sky; vx.fillRect(-W/2,-H/2,W,H);
    // A fine progress ring and four star points share the same fade as the emblem.
    vx.save();
    vx.globalAlpha = unit(1-p*3.8);
    vx.scale(1-.3*p,1-.3*p);
    vx.lineWidth = 1; vx.strokeStyle = '#e6bdab';
    vx.beginPath(); vx.arc(0,0,r,0,Math.PI*2); vx.stroke();
    vx.lineWidth = 2; vx.strokeStyle = '#bd705b'; vx.lineCap='round';
    vx.beginPath(); vx.arc(0,0,r,-Math.PI/2,Math.PI*(2*intro.fill-.5)); vx.stroke();
    for(let i=0;i<4;i++){
      vx.save(); vx.rotate(i*Math.PI/2); vx.translate(r,0);
      const a = 5+Math.sin(t*2+i)*1.2;
      vx.fillStyle='#c47c57'; vx.beginPath();
      for (let j=0;j<4;j++){vx.moveTo(0,-a*1.5);vx.quadraticCurveTo(.7,-.7,a*1.5,0);vx.lineTo(0,0);vx.fill();vx.rotate(Math.PI/2)}
      vx.restore();
    }
    vx.translate(0,r*.055); const k=r*(.0098+.00016*Math.sin(t*3));vx.scale(k,k);
    const ink = vx.createLinearGradient(0,-55,0,44);
    ink.addColorStop(0,'#f6a871');ink.addColorStop(1,'#bc5175');
    vx.fillStyle=ink;drawPaw([1,1,1,1],1);vx.restore();
    if (p>0) {
      // Begin with a soft bloom, then reveal the illustration from the centre out.
      const edge = R*(1.57*p-.22), feather = R*.49;
      const mask = vx.createRadialGradient(0,0,0,0,0,R*2);
      for(let i=0;i<=32;i++){
        const a=unit((edge-i*R/16)/feather+.5);
        mask.addColorStop(i/32,'rgba(0,0,0,'+a*a*(3-2*a)+')');
      }
      vx.globalCompositeOperation='destination-out';
      vx.fillStyle=mask;vx.fillRect(-W/2,-H/2,W,H);
    }
  }
  const tick = time => curtain(time);
  gsap.ticker.add(tick);
  const need = ['bg', 'pillars_l', 'pillars_r', 'deer_sealed', 'deer_free', 'cat_back', 'trees', 'bank'];
  let got = 0;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // a picture lost on the way is asked for again: the valley must not open without its beast
  const sure = async n => { for (let i = 0; i < 4; i++) try { return await view.load(n); } catch { await wait(1600); } };
  const all = Promise.all(need.map(n => sure(n).then(() => { got++; })));
  const pour = (_, ms) => { intro.fill += (got/need.length - intro.fill)*(1-Math.exp(-ms/380)); };
  gsap.ticker.add(pour);
  const later = async () => {
    // unpacking a picture costs a moment: it waits until nothing is moving
    const calm = async () => { do await wait(140); while (!started || view.mix < 1 || fogged() < .98); };
    for (const n of [...IDS.map(i => 'stage_' + i), 'stage_evo', ...MODES.map(m => 'mode_' + m), 'ending']) {
      await calm();
      const id = n.slice(6), c = pets['cat_' + id];
      if (n.startsWith('stage_') && c) { c.src = `img/cat_${id}.webp`; await c.decode().catch(() => {}); }
      if (n === 'stage_evo') for (const k of [1, 2, 3, 4, '2b', '3b']) { const e = pets['evo_' + k]; e.src = `img/evo_${k}.webp`; await e.decode().catch(() => {}); }
      await view.load(n).catch(() => {});
    }
  };
  Promise.all([Promise.race([all, wait(9000)]), wait(760)]).then(async () => {
    gsap.ticker.remove(pour);
    gsap.to(intro, {fill:1,duration:.27,ease:'sine.out'});
    stop = PLACE[location.hash] || 0;
    cur =  STOPS[stop][0];
    if (stop) {
      const target = stop===3 ? 'stage_fire' : stop===4 ? 'stage_evo' : 'mode_survival';
      await Promise.race([view.load(target).catch(()=>{}),wait(2400)]);
    }
    controls(); step();
    // a trial before the curtain opens: a slow machine starts light instead of stuttering through the opening
    const ms = view.cost();
    if (ms > 11) { if (!view.lite) lighten(); view.lower(ms > 40 ? 1 : ms > 20 ? 1.25 : 1.5); }
    view.frame(performance.now(),.016,0,1);
    fog.frame(0,0); fog.frame(0,1);
    last = performance.now(); requestAnimationFrame(frame); root.classList.add('ready');
    later();
    gsap.timeline({onComplete(){ gsap.ticker.remove(tick); vc.remove(); }})
      .to(intro,{reveal:1,duration:1.48,ease:'sine.inOut'},.23)
      .add(()=>{root.classList.add('open');started=true;},1.05);
  });
}
