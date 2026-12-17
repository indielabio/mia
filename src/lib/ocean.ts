const VERT = 'attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }';

const FRAG = `
precision highp float;
uniform vec2 u_res; uniform float u_time; uniform vec2 u_mouse;
const mat2 OCTAVE_M = mat2(1.6, 1.2, -1.2, 1.6);
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return -1.0 + 2.0 * mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbmClouds(vec2 p){
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * (noise(p) * 0.5 + 0.5); p = OCTAVE_M * p * 1.12; a *= 0.5; }
  return v;
}
float seaOctave(vec2 uv, float choppy){
  uv += noise(uv);
  vec2 wv = 1.0 - abs(sin(uv)); vec2 swv = abs(cos(uv));
  wv = mix(wv, swv, wv);
  return pow(1.0 - pow(wv.x * wv.y, 0.65), choppy);
}
float seaH(vec2 uv, int n){
  float freq = 0.16; float amp = 0.36; float choppy = 2.5;
  uv.x *= 0.78; float t = u_time * 0.44; float h = 0.0;
  for (int i = 0; i < 6; i++) {
    if (i >= n) break;
    float d = seaOctave((uv + t) * freq, choppy);
    d += seaOctave((uv - t) * freq, choppy);
    h += d * amp; uv = OCTAVE_M * uv; freq *= 1.9; amp *= 0.22; choppy = mix(choppy, 1.0, 0.2);
  }
  return h;
}
float mapSea(vec3 p){ return p.y - seaH(p.xz, 3); }
float mapSeaDetailed(vec3 p){ return p.y - seaH(p.xz, 6); }
vec3 getNormal(vec3 p, float eps){
  vec3 n; n.y = mapSeaDetailed(p);
  n.x = mapSeaDetailed(vec3(p.x + eps, p.y, p.z)) - n.y;
  n.z = mapSeaDetailed(vec3(p.x, p.y, p.z + eps)) - n.y;
  n.y = eps; return normalize(n);
}
float traceOcean(vec3 ori, vec3 dir, out vec3 p){
  float tm = 0.0;
  float tx = min(380.0, (-0.15 - ori.y) / min(dir.y, -0.002));
  float hx = mapSea(ori + dir * tx);
  if (hx > 0.0) { p = ori + dir * tx; return tx; }
  float hm = mapSea(ori + dir * tm); float tmid = 0.0;
  for (int i = 0; i < 9; i++) {
    tmid = mix(tm, tx, hm / (hm - hx + 0.00001));
    p = ori + dir * tmid; float hmid = mapSea(p);
    if (hmid < 0.0) { tx = tmid; hx = hmid; } else { tm = tmid; hm = hmid; }
  }
  return tmid;
}
vec3 getSky(vec3 rd, vec3 sunDir){
  float y = max(rd.y, 0.0);
  vec3 zenith = vec3(0.13, 0.48, 0.78); vec3 midSky = vec3(0.42, 0.75, 0.90); vec3 horizon = vec3(0.84, 0.94, 0.96);
  vec3 col = mix(horizon, midSky, pow(y, 0.45)); col = mix(col, zenith, pow(y, 1.15));
  float sunDot = max(dot(rd, sunDir), 0.0);
  col += vec3(1.0, 0.93, 0.78) * pow(sunDot, 4.0) * 0.22;
  if (rd.y > 0.004) {
    vec2 cloudUV = rd.xz / (rd.y + 0.19) * 0.42 + vec2(u_time * 0.011, u_time * 0.004);
    float c = fbmClouds(cloudUV);
    float mask = smoothstep(0.50, 0.85, c) * smoothstep(0.0, 0.22, rd.y);
    vec3 cloudBright = mix(vec3(0.99), vec3(1.0, 0.97, 0.89), pow(sunDot, 3.0));
    vec3 cloudCol = mix(vec3(0.68, 0.81, 0.88), cloudBright, smoothstep(0.45, 0.84, c));
    col = mix(col, cloudCol, mask * 0.56);
  }
  col += vec3(1.0, 0.96, 0.84) * pow(sunDot, 38.0) * 0.55;
  col += vec3(1.0, 0.99, 0.93) * smoothstep(0.9985, 0.9996, sunDot) * 2.1;
  return col;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res.xy) / u_res.y;
  float yaw = (u_mouse.x - 0.5) * 0.07; float cy = cos(yaw), sy = sin(yaw);
  vec3 ro = vec3(0.0, 3.0 + sin(u_time * 0.35) * 0.035, u_time * 0.14);
  vec3 rd = normalize(vec3(uv.x, uv.y - 0.04, 1.55));
  rd.xz = mat2(cy, -sy, sy, cy) * rd.xz;
  float sunOffsetX = u_res.x < u_res.y ? 0.18 : 0.36;
  vec3 sunDir = normalize(vec3(sunOffsetX, 0.22, 1.0));
  vec3 col = getSky(rd, sunDir);
  vec3 horizonCol = getSky(normalize(vec3(rd.x, 0.003, rd.z)), sunDir);
  if (rd.y < 0.0) {
    vec3 p; float dist = traceOcean(ro, rd, p);
    float eps = max(0.011, dist * dist * 0.00016);
    vec3 n = getNormal(p, eps);
    float fresnel = clamp(1.0 - max(dot(n, -rd), 0.0), 0.0, 1.0);
    fresnel = 0.04 + 0.92 * pow(fresnel, 4.0);
    vec3 reflDir = reflect(rd, n); reflDir.y = abs(reflDir.y);
    vec3 reflected = getSky(reflDir, sunDir);
    float shallow = exp(-dist * 0.038);
    vec3 waterBase = mix(vec3(0.015, 0.24, 0.38), vec3(0.02, 0.47, 0.55), exp(-dist * 0.014));
    waterBase = mix(waterBase, vec3(0.09, 0.68, 0.67), shallow * 0.85);
    float diff = pow(max(dot(n, sunDir), 0.0) * 0.45 + 0.55, 2.0);
    float crestGlow = max(0.0, p.y - 0.18) * 0.42;
    vec3 refracted = waterBase * (0.62 + 0.42 * diff) + vec3(0.10, 0.62, 0.58) * crestGlow;
    vec3 seaCol = mix(refracted, reflected, fresnel * 0.78);
    float sp = max(dot(reflect(rd, n), sunDir), 0.0);
    seaCol += vec3(1.0, 0.98, 0.90) * pow(sp, 210.0) * 1.85;
    seaCol += vec3(1.0, 0.94, 0.82) * pow(sp, 22.0) * 0.18;
    float fog = 1.0 - exp(-dist * 0.0068);
    col = mix(seaCol, horizonCol, clamp(fog, 0.0, 1.0));
  }
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(clamp(col, 0.0, 1.0), vec3(0.95));
  gl_FragColor = vec4(col, 1.0);
}`;

/** Renders the animated ocean into `canvas`. Returns a cleanup function. */
export function startOcean(canvas: HTMLCanvasElement, isPaused: () => boolean): () => void {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return () => {};

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram();
  if (!vs || !fs || !prog) return () => {};

  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');

  let t = 14;
  let mx = 0.5;
  let target = 0.5;
  let last = 0;
  let raf = 0;
  let visible = true;

  const draw = () => {
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, mx, 0.5);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    draw();
  };

  const onMove = (e: MouseEvent) => {
    target = e.clientX / Math.max(window.innerWidth, 1);
  };
  window.addEventListener('mousemove', onMove, { passive: true });

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  // Skip rendering while the hero is scrolled out of view.
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(canvas);

  resize();

  const loop = (now: number) => {
    if (!last) last = now;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (visible && !isPaused()) {
      mx += (target - mx) * 0.04;
      t += dt;
      draw();
    }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener('mousemove', onMove);
  };
}
