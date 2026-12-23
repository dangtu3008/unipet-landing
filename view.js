// The moving picture behind the page: one WebGL canvas that draws the layered valley of the opening and dissolves
// every later picture into the next like ink, so no two scenes ever meet at a cut edge.
window.makeView = cv => {
  const gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const HEAD = `#version 300 es
precision highp float;
uniform vec2 size;uniform float t;
float h(vec2 v){v=fract(v*vec2(123.34,456.21));v+=dot(v,v+45.32);return fract(v.x*v.y);}
float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 v){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(v);v=mat2(1.6,1.2,-1.2,1.6)*v+7.3;a*=.5;}return s;}
out vec4 o;
`;
  const VERT = `#version 300 es
in vec2 a;uniform vec2 size;uniform vec4 box;out vec2 uv;out vec2 px;
void main(){uv=a;px=box.xy+a*box.zw;gl_Position=vec4(px.x/size.x*2.-1.,1.-px.y/size.y*2.,0.,1.);}`;
  const prog = frag => {
    const p = gl.createProgram();
    for (const [k, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, HEAD + frag]]) {
      const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x));
      gl.attachShader(p, x);
    }
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    const loc = {};
    return { use() { gl.useProgram(p); }, u: k => loc[k] ?? (loc[k] = gl.getUniformLocation(p, k)) };
  };

  // picture A dissolves into picture B, spreading from a point
  const pic = prog(`
in vec2 px;uniform sampler2D A,B;uniform vec4 ra,rb;uniform float snap,k;uniform vec2 from;
vec3 at(sampler2D s,vec4 r,vec2 p,float flip){vec2 q=(p-r.xy)/r.zw;if(flip>.5)q.y=1.-q.y;return texture(s,q).rgb;}
void main(){
  vec3 b=at(B,rb,px,0.);
  if(k>=1.){o=vec4(b,1.);return;}
  float f=fbm(px/size.y*3.2+t*.05),d=distance(px,from)/size.y;
  float m=smoothstep(0.,.8,k*(1.95+size.x/size.y)-d-f*1.1),e=m*(1.-m)*4.;
  vec2 push=(f-.5)*.012*e*size.y*normalize(px-from+.01);
  vec3 a=at(A,ra,px+push,snap);b=at(B,rb,px-push*(1.-m),0.);
  o=vec4(mix(a,b,m)+vec3(1.,.78,.5)*e*e*.2,1.);
}`);
  // one layer of the valley, drained of colour until the flood reaches it
  const layer = prog(`
in vec2 uv;in vec2 px;uniform sampler2D A,B;uniform float swap,flip,flood,subject;uniform vec2 from;
void main(){
  if(subject>1.5){
    // Soft ambient occlusion on the stone, then narrow contact patches under paws.
    vec2 d=(uv-vec2(.5,.49))*2.; d.x=-d.x;
    float a=.39*exp(-dot(d*d,vec2(3.8,6.)));
    a+=.46*exp(-dot((d-vec2(-.15,.11))*(d-vec2(-.15,.11)),vec2(48.,110.)));
    a+=.36*exp(-dot((d-vec2(.26,-.07))*(d-vec2(.26,-.07)),vec2(54.,100.)));
    o=vec4(vec3(.17,.065,.18)*a,a);return;
  }
  vec2 q=vec2(flip>.5?1.-uv.x:uv.x,uv.y);
  vec4 c=texture(A,q);if(swap>0.)c=mix(c,texture(B,q),swap);
  if(c.a<.004)discard;
  if(flood<1.){
    float l=dot(c.rgb,vec3(.3,.59,.11));
    vec3 g=mix(vec3(l),c.rgb,.64)*mix(vec3(.44,.34,.64),vec3(1.,.84,1.),l/c.a);
    float m=0.;
    if(flood>0.){
      m=smoothstep(0.,.4,flood*(1.5+size.x/size.y)-distance(px,from)/size.y-fbm(px/size.y*3.+t*.08)*.9);
      g+=vec3(1.,.8,.5)*c.a*pow(m*(1.-m)*4.,2.)*.55;
    }
    c.rgb=mix(g,c.rgb,m);
  }
  if(subject>.5){
    // Cooler occlusion below the belly and warm light from the deer.
    c.rgb*=mix(vec3(1.05,.99,.96),vec3(.74,.71,.82),smoothstep(.38,1.,uv.y));
    c.rgb+=vec3(.095,.045,.025)*c.a*pow(1.-uv.y,2.);
  }
  o=c;
}`);
  // shade behind the words: left, top, bottom
  const shade = prog(`
in vec2 uv;uniform vec3 col,amt;uniform float low,tint,tall;
void main(){
  float a=1.-(1.-amt.x*pow(smoothstep(.62,0.,uv.x),1.3))*(1.-amt.y*smoothstep(.52,0.,uv.y))*(1.-amt.z*smoothstep(low*.3125+.2075,low,uv.y));
  // the nine worlds: a straight fade of the element's deep colour from the left (from the top on a tall screen) and the bottom
  float side=tall>.5?1.-uv.y/.5:1.-uv.x/.46,foot=1.-(1.-uv.y)/(tall>.5?.42:.34);
  a=mix(a,.82*(1.-(1.-max(side,0.))*(1.-max(foot,0.))),tint);
  // Keep the labels readable even in the sunlit worlds.
  float mask=tall>.5?1.-smoothstep(.22,.45,uv.y):1.-smoothstep(.16,.45,uv.x);
  vec3 colLocal=vec3(.16,.05,.17);
  o=vec4(mix(col*a,colLocal,.28*mask*tint),mix(a,1.,.28*mask*tint));
}`);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const tex = {}, snapTex = gl.createTexture();
  const bind = (unit, x) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x); };
  const wrap = min => {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  };
  // a tall phone sees only a slice of the wide pictures: it loads that slice alone (<name>_p, made by make_landing_art.py)
  const SLICE = { bg: [.3, .7], stage_evo: [.43, .9], mode_survival: [.33, 1], mode_tower: [.35, 1], mode_runner: [.29, .99], mode_gems: [.2, 1], ending: [.08, .86] };
  const slice = n => SLICE[n] || (n.startsWith('stage_') ? [.43, .82] : null);
  let phone = innerWidth < innerHeight * .7;
  const tall = () => W < H * (phone ? .73 : .7);   // a sliding address bar must not swap the pictures to and fro
  let waits = {};
  const load = name => waits[name] ??= (async () => {
    const cut = phone && slice(name), mine = waits, src = `img/${name}${cut ? '_p' : ''}.webp`, how = { premultiplyAlpha: 'premultiply' };
    // from a blob the picture is unpacked off the main thread, so loading never stalls the scroll
    const bmp = await fetch(src).then(r => r.blob()).then(b => createImageBitmap(b, how)).catch(async () => {
      const im = new Image(); im.src = src; await im.decode(); return createImageBitmap(im, how);
    });
    if (mine !== waits) return bmp.close();   // the phone was turned meanwhile
    const x = gl.createTexture(); bind(0, x);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
    if (cut) wrap(gl.LINEAR); else { gl.generateMipmap(gl.TEXTURE_2D); wrap(gl.LINEAR_MIPMAP_LINEAR); }
    x.cut = cut; x.ratio = cut ? 1.5 : bmp.width / bmp.height; tex[name] = x; bmp.close();
  })().catch(e => { setTimeout(() => { delete waits[name]; }, 1500); throw e; });   // a dropped picture may be asked for again

  let W = 1, H = 1, k = matchMedia('(pointer:coarse)').matches ? 2 : 1.5, dpr = 1, cur = 'gate', focus = null, mix = 1, snapped = false, drawn = '', odd = false, seen = null;
  const size = (w, h) => {
    W = w; H = h; dpr = Math.min(devicePixelRatio || 1, k); drawn = '';
    if (tall() !== phone) {   // turned round: the other cut of every sliced picture
      phone = !phone; waits = {}; const old = Object.keys(tex).filter(slice);
      for (const n in tex) if (!old.includes(n)) waits[n] = Promise.resolve();
      for (const n of old) { gl.deleteTexture(tex[n]); delete tex[n]; }
      load('bg').catch(() => {}); if (cur !== 'gate') load(cur).catch(() => {});
    }
    cv.width = W * dpr | 0; cv.height = H * dpr | 0; gl.viewport(0, 0, cv.width, cv.height); snapped = false; mix = 1;
  };
  // cover the screen, keeping the picture's own point (x,y) as near as possible to the screen point (tx,ty)
  const place = (f, zoom = 1, lean = 0) => {
    if (f.diameter) {
      // Lock the projected diameter and rim across all nine painted terraces.
      const w = Math.max(W*.77,H*1.27)/f.diameter;
      const h = H * Math.max(1.10, .066/f.depth);
      return {x:f.tx*W-f.x*w,y:f.ty*H-f.y*h,w,h};
    }
    const q = tex[cur]?.ratio || 1.5, w = Math.max(W, H * q * (f.fit || 1)) * (f.over || 1.03) * zoom, h = w / q, keep = (v, lo) => Math.min(0, Math.max(lo, v));
    return { x: keep(f.tx * W - f.x * w + lean * w * .008, W - w), y: keep(f.ty * H - f.y * h, f.up ? -h : H - h), w, h };   // up: may end above the bottom, words cover the rest
  };
  const quad = (p, x, y, w, h) => { gl.uniform2f(p.u('size'), W, H); gl.uniform4f(p.u('box'), x, y, w, h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };

  const v = {
    load, size, place,
    G: { bg: 1, ruin: 1, deer: .76, shake: 0, kid: 1, kidY: 0, tree: 0, bank: 0, flood: 0, free: 0 },
    col: [.17, .08, .19], amt: [0, 0, 0], low: 1, tint: 0,
    get now() { return cur; }, get mix() { return mix; }, get w() { return W; }, get h() { return H; },
    lite: false,
    lower(to = Math.max(1, dpr * .8)) { if (dpr > to) { k = to; size(W, H); } },
    // how long this machine takes to draw the picture on screen, in ms (reading a pixel back makes it finish the work)
    cost() {
      const px = new Uint8Array(4), run = n => { const a = performance.now(); for (let i = 0; i < n; i++) { paint(i, 0, 1); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return (performance.now() - a) / n; };
      run(2); return run(3);
    },
    // go to another picture; from = where the ink starts, in screen parts
    show(name, f, cut, from = [.6, .6]) {
      if (cut || !tex[name] && name !== 'gate') { mix = 1; }
      else {
        if (seen) paint(...seen);   // the last frame again: the canvas does not keep it, which phones thank us for
        bind(0, snapTex); gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, 0, 0, cv.width, cv.height, 0); wrap(gl.LINEAR); snapped = true; mix = 0;
      }
      cur = name; focus = f; v.from = from; drawn = '';
    },
    ready: name => name === 'gate' || !!tex[name],
    frame(ms, dt, lean, zoom) {
      if (cur !== 'gate' && tex[cur]) mix = Math.min(1, mix + dt / (focus?.diameter ? .78 : 2));
      // nothing moved: the picture on screen stays; the valley always moves, on a weak machine every other frame
      if (cur === 'gate') { drawn = ''; if (v.lite && (odd = !odd)) return; }
      else {
        const now = [cur, !!tex[cur], mix, focus?.diameter ? 0 : lean, focus?.diameter ? 0 : zoom, ...v.amt, ...v.col, v.low, v.tint].map(x => x.toFixed ? x.toFixed(4) : x).join();
        if (now === drawn) return;
        drawn = now;
      }
      paint(ms, lean, zoom);
    },
    from: [.6, .6],
  };

  // a sliced picture fills only its own part of the place meant for the whole one
  const part = (x, r) => x.cut ? { ...r, x: r.x + r.w * x.cut[0], w: r.w * (x.cut[1] - x.cut[0]) } : r;
  function paint(ms, lean, zoom) {
      seen = [ms, lean, zoom];
      const t = ms / 1000;
      if (cur === 'gate') valley(t, lean);
      else if (tex[cur]) {
        const r = part(tex[cur], place(focus, zoom, lean)), e = mix * mix * mix * (mix * (6 * mix - 15) + 10);
        pic.use(); bind(0, snapped ? snapTex : tex[cur]); bind(1, tex[cur]);
        gl.uniform1i(pic.u('A'), 0); gl.uniform1i(pic.u('B'), 1); gl.uniform1f(pic.u('t'), t);
        gl.uniform4f(pic.u('ra'), 0, 0, W, H); gl.uniform4f(pic.u('rb'), r.x, r.y, r.w, r.h);
        gl.uniform1f(pic.u('snap'), 1); gl.uniform1f(pic.u('k'), snapped ? e : 1);
        gl.uniform2f(pic.u('from'), v.from[0] * W, v.from[1] * H);
        quad(pic, 0, 0, W, H);
      }
      shade.use(); gl.uniform3fv(shade.u('col'), v.col); gl.uniform3fv(shade.u('amt'), v.amt); gl.uniform1f(shade.u('low'), v.low); gl.uniform1f(shade.u('tint'), v.tint); gl.uniform1f(shade.u('tall'), W < H * .9 ? 1 : 0); quad(shade, 0, 0, W, H);
  }

  function valley(t, lean) {
    const g = v.G, P = W < H;
    layer.use(); gl.uniform1i(layer.u('A'), 0); gl.uniform1i(layer.u('B'), 1); gl.uniform1f(layer.u('t'), t);
    gl.uniform1f(layer.u('flood'), g.flood); gl.uniform2f(layer.u('from'), W / 2, H * .62);
    const put = (name, x, y, w, h, flip = 0, other = name, swap = 0) => {
      if (!tex[name]) return;
      bind(0, tex[name]); bind(1, tex[other] || tex[name]);
      gl.uniform1f(layer.u('subject'), name === 'cat_back' ? 1 : 0);
      gl.uniform1f(layer.u('flip'), flip); gl.uniform1f(layer.u('swap'), swap); quad(layer, x, y, w, h);
    };
    // w wide, standing on y, centred on x
    const stand = (name, x, y, w, ...more) => { const h = w / (tex[name]?.ratio || 1.5); put(name, x - w / 2, y - h, w, h, ...more); };
    // everything stands on the terrace of the bg picture: its top is 67 to 74.8% down that picture, below that is the front of the step
    const b = place(P ? { x: .5, y: .72, tx: .5, ty: .625, fit: 1.34 } : { x: .5, y: .72, tx: .5, ty: .74 }, g.bg, -lean), on = f => b.y + f * b.h;
    if (tex.bg) { const s = part(tex.bg, b); put('bg', s.x, s.y, s.w, s.h); }
    // Two groups of pillars. On a wide screen they are the nearest thing but the tree: always before the deer, each in its corner,
    // their rocks running off the bottom. On a narrow one they would hide the deer: there they are a gate behind it, fixed to the terrace.
    const gate = W < H * 1.2;
    const pillars = (h, x, y, l) => { const w = h * .75, top = y - h * .925; put('pillars_l', x - lean * l, top, w, h); put('pillars_r', W - w - x - lean * l, top, w, h); };
    if (gate) pillars(b.h * (P ? .36 : .56), (1 - g.bg) * W / 2, on(.712), 0);
    const dw = P ? W * (.9 + .35 * (g.deer - .76)) : Math.min(.96 * W, 1.32 * H) * g.deer;
    // its paws keep one point of the terrace for the whole film, with a shadow under the body: it never lifts off
    const dx = W / 2 - lean * (gate ? 0 : 10) + g.shake * 6, paws = on(P ? .727 : .746);
    if (tex.deer_sealed) { gl.uniform1f(layer.u('subject'), 2); quad(layer, dx - dw * .56, paws - dw * .075, dw * 1.12, dw * .13); }
    stand('deer_sealed', dx, paws + dw * .028, dw * (1 + .004 * Math.sin(t * 1.3)), 0, 'deer_free', g.free);
    const kh = (P ? Math.min(.143 * H, .24 * W) : .272 * H) * g.kid, br = Math.sin(t * 1.9) * .003;
    if (tex.cat_back) {
      const kw = kh * tex.cat_back.ratio * (1 - br), hh = kh * (1 + br);
      const x = W * (P ? .65 : .552) - lean * 8;
      const feet = on(P ? .745 : .91 - g.kidY * .75);
      gl.uniform1f(layer.u('subject'), 2);
      quad(layer, x-kw*.86, feet-hh*.155, kw*1.74, hh*.25);
      put('cat_back', x-kw/2, feet-hh, kw, hh, 1);
    }
    if (!gate) pillars(H * g.ruin, (1 - g.ruin) * H * .19 - H * .05, H * (1.03 + (g.ruin - 1) * .25), 18);
    if (g.tree < 1) {
      const th = H * (P ? .72 : 1.06) * (1 + .7 * g.tree), tw = th * (tex.trees?.ratio || .73), sw = Math.sin(t * .7) * H * .004;
      const off = (P ? Math.max(.38 * W, tw * .84 - W * .36) : .05 * W) + g.tree * 1.5 * Math.max(H, W * .6) - sw, y = -.03 * H - .2 * H * g.tree;
      put('trees', -off - lean * 34, y, tw, th); put('trees', W + off - tw - lean * 34, y - th * .095, tw, th, 1);
    }
    if (g.bank < 1) stand('bank', W / 2 - lean * 40, H * (1.03 + .75 * g.bank), Math.max(1.12 * W, 1.2 * H) * (1 + .8 * g.bank));
  }
  return v;
};
