// A single breeze carries three translucent layers across the scene.
window.makeFog = cv => {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) {
    cv.style.background='linear-gradient(135deg,#fff2de,#f3d9ec,#d9c4e1)';
    return {size(){}, frame(ms,p){cv.style.opacity=1-Math.min(1,Math.abs(p)*1.4)}};
  }
  const pr = gl.createProgram();
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(pr, s); };
  sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
  sh(gl.FRAGMENT_SHADER, `
precision highp float;
uniform vec2 size;uniform float p;
float h(vec2 v){v=fract(v*vec2(123.34,456.21));v+=dot(v,v+45.32);return fract(v.x*v.y);}
float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
// Broad contours, softly lit on their upper edge, with smaller puffs drifting above.
vec4 cloud(vec2 u,float phase,float seed,float depth,vec3 base,vec3 light){
  vec2 q=vec2(u.x*2.8-phase*1.35+seed,u.y*3.8+phase*1.6+seed);
  float broad=n(q*.84);
  float billow=.60*broad+.28*n(q*2.12+17.)+.12*n(q*4.3+31.);
  // Rounded lobes of two sizes break up the long diagonal.
  float b=q.x*1.58+seed+.55*broad;
  float lobe=sqrt(max(.001,1.-pow(abs(fract(b)-.5)*1.94,2.)));
  float ridge=(billow-.5)*.34+.036*sin(q.x*3.2+q.y*.9)+.095*(lobe-.6);
  float d=u.y+.36*u.x+ridge-phase*1.78;
  float edge=depth-abs(d);
  float alpha=smoothstep(-.112,.105,edge);
  float l=clamp(.16+.75*billow+.15*sin(q.x+q.y)+.20*d,0.,1.);
  vec3 colour=mix(base,light,l)+vec3(.16,.125,.087)*exp(-180.*edge*edge);
  return vec4(colour*alpha,alpha);
}
void main(){
  vec2 u=gl_FragCoord.xy/size-.5;
  float phase=p;
  vec4 farCloud=cloud(u,phase,.8,.92,vec3(.73,.68,.86),vec3(1.,.94,.92));
  vec4 mid=cloud(u,phase*1.035,18.3,.74,vec3(.79,.61,.79),vec3(1.,.92,.88));
  vec4 nearCloud=cloud(u,phase*1.10,9.7,.46,vec3(.91,.69,.79),vec3(1.,.96,.89));
  vec4 c=mid+farCloud*(1.-mid.a);
  c=nearCloud+c*(1.-nearCloud.a);
  // Hide the exact frame in which the scene underneath changes.
  float cover=1.-smoothstep(.02,.16,abs(p));
  c+=vec4(.95,.86,.94,1.)*(1.-c.a)*cover;
  // Pinpoints of warm light travel with the vapour.
  vec2 cell=(u*vec2(size.x/size.y,1.)-vec2(.21,.34)*p)*6.;
  vec2 id=floor(cell);
  vec2 delta=abs(fract(cell)-.2-vec2(h(id),h(id+8.))*.6);
  float ray=exp(-dot(delta*vec2(105.,19.),delta*vec2(105.,19.)))+exp(-dot(delta*vec2(23.,105.),delta*vec2(23.,105.)));
  c.rgb+=c.a*step(.66,h(id+2.))*vec3(1.,.88,.56)*(.34*ray+.075*exp(-90.*dot(delta,delta)));
  gl_FragColor=c*(1.-smoothstep(.79,.99,abs(p)));
}`);
  gl.bindAttribLocation(pr, 0, 'a');
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = k => gl.getUniformLocation(pr, k), uS = U('size'), uP = U('p');
  return {
    // cloud is soft: half of the screen's resolution is enough, a third on a weak machine
    size(w, h) { const k = document.documentElement.classList.contains('lite') ? 3 : 2; cv.width = w / k | 0; cv.height = h / k | 0; gl.viewport(0, 0, cv.width, cv.height); },
    frame(ms, clear) {
      const on = Math.abs(clear) < .995;
      cv.style.visibility = on ? 'visible' : 'hidden';
      if (!on) return;
      gl.uniform2f(uS, cv.width, cv.height); gl.uniform1f(uP, clear);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
};
