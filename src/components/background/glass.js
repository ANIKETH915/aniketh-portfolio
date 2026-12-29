// A pair of twisted glass strips. The transverse coordinate drives both
// the curved edge and the moving bands of reflected light.
const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 2.0 : 0.0, gl_VertexID == 2 ? 2.0 : 0.0);
  uv = vec2(p.x, 1.0-p.y);
  gl_Position = vec4(2.0*p-1.0, 0., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 pixel;
uniform vec4 motion;
uniform float portrait;
float shine(float x, float k) { return 1.0/(1.0+k*x*x); }

vec3 glass(vec3 base, float u, float distance, float width, float phase) {
  float twist = sin(u*8.0 + phase);
  float v = distance / (width * sqrt(.026 + .974*twist*twist));
  float edge = 1.-abs(v);
  float aa = max(fwidth(v), .002);
  if (edge < -aa) return base;
  float s = v * twist / sqrt(.025 + twist*twist);
  float axis = u*10. + phase*.62;
  float bend = sin(axis + s*1.4);
  float a = s + .46*bend + .16*cos(axis*.52);
  vec3 teal = vec3(.04,.61,.56);
  vec3 ice = vec3(.68,.91,.97);
  vec3 mint = vec3(.53,1.,.81);
  vec3 reflectance = mix(teal,ice,.5+.5*cos(axis+s*4.));
  reflectance = mix(reflectance,mint,shine(a-.34,15.));
  reflectance += vec3(.17,.07,.10)*cos(vec3(0.,.4,1.3)+s*5.+axis*.45);
  vec3 c = mix(base,reflectance,.41+.27*sin(axis+s*2.));
  c += vec3(.35,.28,.22)*shine(a-.48,100.);
  c += vec3(.3,.35,.54)*shine(a+.58,110.);
  c += vec3(.6,.46,.32)*shine(a-.55,1450.);
  c += vec3(.35,.27,.35)*shine(s+.39+.24*cos(axis),510.);
  c -= vec3(.25,.1,.13)*shine(edge-.1,300.);
  c += vec3(.52,.44,.31)*shine(edge-.028,2800.);
  c += vec3(.28,.22,.2)*shine(edge-.23,3300.);
  return mix(base,c,smoothstep(-aa,aa,edge));
}
void main() {
  float t=motion.x;
  float page=motion.y;
  float phase=t*.43+page*1.65;
  vec2 p=uv+.025*motion.zw;
  vec3 c=mix(vec3(.91,.96,.98),vec3(.52,.93,.79),smoothstep(.16,1.25,p.x+p.y*.3));
  c+=vec3(.07,.025,.035)*sin(p.y*4.+p.x*3.+phase*.27);
  c+=vec3(.04,.015,.04)*cos(p.x*5.-p.y*4.+phase*.39);
  float rise=.07*sin(page*1.2);
  float x=.703+.125*cos(p.y*6.+phase*.71)+.065*sin(p.y*11.-phase*.48)-rise;
  x=mix(x,.97+.1*sin(p.y*9.+phase),portrait);
  c=glass(c,p.y,p.x-x,.114+.035*portrait,phase+1.8);
  float y=.91-.108*sin(5.*p.x+phase*.64)-.068*sin(9.*p.x-phase*.41)-rise;
  c=glass(c,p.x,p.y-y,.139-.04*portrait,-phase+.9);
  /* Fades out behind the text. Doing it here is far cheaper than a CSS mask. */
  float side=mix(uv.x<.31 ? mix(.467,.333,uv.x/.31) : mix(.333,1.,min(1.,(uv.x-.31)/.28)),
    max(mix(1.,.2,min(1.,uv.x/.18)), mix(.2,1.,max(0.,(uv.x-.78)/.22))), portrait);
  float end=mix(clamp((uv.y-.66)/.21,0.,1.), 1.-clamp((uv.y-.25)/.3,0.,1.), portrait);
  float cover=side+end*(1.-side);
  pixel=vec4(clamp(c,0.,1.)*cover,cover);
}`;

export function glassField(surface) {
  const gl = surface.getContext("webgl2", { antialias: false, depth: false });
  if (!gl) throw new Error("No WebGL2");
  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const motion = gl.getUniformLocation(program, "motion");
  const portrait = gl.getUniformLocation(program, "portrait");
  const state = { width: 0, height: 0, scroll: 0, x: .5, y: .5 };
  let frame = 0, last = 0, time = 0, scroll = 0, x = .5, y = .5;

  function draw(now) {
    frame = 0;
    if (state.paused || !state.width) return;
    if (!state.still && last && now - last < 31) {
      frame = requestAnimationFrame(draw);
      return;
    }
    const dt = Math.min(.075, (now-last)/1000);
    last = now;
    const ease = 1-Math.exp(-dt*7);
    if (!state.still) {
      time += dt;
      scroll += (state.scroll-scroll)*ease;
      x += (state.x-x)*ease;
      y += (state.y-y)*ease;
    }
    gl.uniform4f(motion, time, scroll/state.height, x-.5, y-.5);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!state.still) frame = requestAnimationFrame(draw);
  }

  return {
    update(change) {
      Object.assign(state, change);
      if (change.width && change.height) {
        const {width, height, dpr} = state;
        const scale = Math.min(dpr, 2, Math.sqrt(1450000/(width*height)));
        surface.width = Math.round(width*scale);
        surface.height = Math.round(height*scale);
        gl.viewport(0,0,surface.width,surface.height);
        gl.uniform1f(portrait, width < 760 || width < height ? 1 : 0);
        scroll = state.scroll;
      }
      if (!state.paused && !frame) frame = requestAnimationFrame(draw);
    },
    stop() {
      cancelAnimationFrame(frame);
      gl.deleteProgram(program);
    },
  };
}
