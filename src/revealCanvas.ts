/**
 * Full-bleed portrait whose second version is painted in by the pointer
 * through a liquid mask (raw WebGL). Two passes: one keeps the fading paint
 * trail, the other composites background, name and portrait through it.
 */
export interface Portrait {
  src: string;
  size: [number, number];  // coordinate space the numbers below are measured in
  eyes: [number, number];  // midpoint between the eyes
  scale: number;           // face size relative to the first portrait
}

export interface World {
  portrait: Portrait;
  name: string;
  background: [number, number, number];
  pattern: [number, number, number];
}

const VERT = `attribute vec2 p; varying vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

const TRAIL = `
precision highp float;
varying vec2 uv;
uniform sampler2D uPrev;
uniform vec4 uStroke;   // from.xy, to.xy
uniform float uAspect, uTime, uRadius;
void main(){
  // Let the paint drift so its edges run like liquid
  vec2 flow = vec2(sin(uv.y * 9. + uTime * .9) + sin(uv.y * 17. - uTime * .7),
                   cos(uv.x * uAspect * 8. + uTime * .8) + sin(uv.x * uAspect * 15. + uTime)) * .0011;
  vec2 q = uv - flow;
  float s = .004;
  float prev = (texture2D(uPrev, q).r * 2.
    + texture2D(uPrev, q + vec2(s, 0.)).r + texture2D(uPrev, q - vec2(s, 0.)).r
    + texture2D(uPrev, q + vec2(0., s)).r + texture2D(uPrev, q - vec2(0., s)).r) / 6.;
  vec2 k = vec2(uAspect, 1.);
  vec2 a = uStroke.xy * k, b = uStroke.zw * k, pos = uv * k, ab = b - a;
  float h = clamp(dot(pos - a, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
  float brush = 1. - smoothstep(0., uRadius, distance(pos, a + ab * h));
  gl_FragColor = vec4(max(prev - .0085, brush), 0., 0., 1.);
}`;

const COMPOSE = `
precision highp float;
varying vec2 uv;
uniform sampler2D uTrail, uImgA, uImgB, uNameA, uNameB;
uniform vec3 uBgA, uBgB, uPatA, uPatB;
uniform vec4 uFaceA, uFaceB;  // eyes.xy, size.xy
uniform float uScaleB, uAspect, uTime, uUnits, uEyeY, uFade, uLoaded;
uniform vec2 uLean, uPx;

float field(vec2 p){
  p += .35 * vec2(sin(p.y * 1.7 + uTime * .11), cos(p.x * 1.3 - uTime * .09));
  return sin(p.x * 2.1 + 1.3 * sin(p.y * 1.4)) + sin(p.y * 2.7 + 1.1 * cos(p.x * 1.9)) * .8;
}
vec4 face(sampler2D t, vec4 f, float s, vec2 p){
  vec2 c = (f.xy + p * s) / f.zw;
  if (c.x < 0. || c.x > 1. || c.y < 0. || c.y > 1.) return vec4(0.);
  return texture2D(t, c);
}
vec3 world(vec3 bg, vec3 pat, vec4 name, vec4 person, float blob, float line){
  vec3 c = mix(bg, pat, blob * .55 + line * .5);
  c = mix(c, vec3(.09, .09, .11), name.a);
  return person.rgb + c * (1. - person.a);
}
void main(){
  vec2 p = vec2((uv.x - .5) * uAspect, uv.y);
  float f = field(p * 1.7);
  vec2 g = vec2(field((p + vec2(uPx.y, 0.)) * 1.7) - f, field((p + vec2(0., uPx.y)) * 1.7) - f);
  float w = max(length(g), 1e-4);
  float blob = smoothstep(.55 - w, .55 + w, f);
  float line = 1. - smoothstep(0., 1.4, abs(fract(f * 1.6) - .5) / (w * 1.6));

  vec2 unit = vec2((uv.x - .5) * uAspect, (1. - uv.y) - uEyeY) * uUnits + uLean * 10.;
  float keep = uFade > 0. ? smoothstep(uFade + .025, max(uFade + .07, min(uFade + .185, .56)), uv.y) : 1.;
  vec4 a = face(uImgA, uFaceA, 1., unit) * keep * uLoaded;
  vec4 b = face(uImgB, uFaceB, uScaleB, unit) * keep * uLoaded;
  vec2 nameUv = vec2(uv.x, 1. - uv.y) - uLean * .006;

  float m = texture2D(uTrail, uv).r + .1 * sin(p.x * 13. + uTime * .6 + 2. * sin(p.y * 9.)) * sin(p.y * 11. - uTime * .5);
  m = smoothstep(.33, .345, m);

  vec3 ca = world(uBgA, uPatA, texture2D(uNameA, nameUv), a, blob, line);
  vec3 cb = world(uBgB, uPatB, texture2D(uNameB, nameUv), b, blob, line);
  gl_FragColor = vec4(mix(ca, cb, m), 1.);
}`;

const STEP = 1 / 60;

export function createRevealCanvas(canvas: HTMLCanvasElement, first: World, second: World, animate: boolean, copyTop: () => number = () => Infinity) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;

  const build = (frag: string) => {
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
      gl.deleteShader(sh);
    }
    gl.bindAttribLocation(prog, 0, "p");
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("Hero shader failed:", gl.getProgramInfoLog(prog));
      return null;
    }
    const cache: Record<string, WebGLUniformLocation | null> = {};
    return { prog, u: (n: string) => (cache[n] ??= gl.getUniformLocation(prog, n)) };
  };
  const trail = build(TRAIL);
  const compose = build(COMPOSE);
  if (!trail || !compose) return null;

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const texture = (w = 1, h = 1) => {
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    return t;
  };
  const upload = (t: WebGLTexture, source: TexImageSource) => {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  };

  const TW = 384, TH = 256;
  const buffers = [0, 1].map(() => {
    const tex = texture(TW, TH);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo };
  });
  const images = [texture(), texture()];
  const names = [texture(), texture()];
  let dead = false;
  let loaded = 0;     // fades the portraits in once both are ready
  let ready = false;

  Promise.all([first, second].map((w, i) => new Promise<void>((resolve, reject) => {
    const img = new Image();
    img.onload = () => { if (!dead) upload(images[i], img); resolve(); };
    img.onerror = reject;
    img.src = w.portrait.src;
  }))).then(() => { ready = true; if (!animate) frame(0); }).catch(() => console.warn("Hero portraits failed to load"));

  let compact = false;
  let nameLine = 0.335; // where the stacked name stands, from the bottom; the photo fades out just above it
  let units = 1150; // photo pixels spanned by the screen height
  const drawNames = () => {
    // Both names share one letter size, set by whichever needs the smaller
    let size = Infinity;
    for (const measure of [true, false]) {
    [first, second].forEach((world, i) => {
      const c = document.createElement("canvas");
      c.width = canvas.width; c.height = canvas.height;
      const x = c.getContext("2d")!;
      x.textBaseline = "alphabetic";
      const font = (px: number) => { x.font = `700 ${px}px "Space Grotesk", sans-serif`; };
      const fit = (text: string, width: number) => { font(100); return 100 * width / x.measureText(text).width; };
      if (compact) {
        if (measure) { size = Math.min(size, fit(world.name, c.width * 0.88)); return; }
        font(size);
        x.textAlign = "center";
        // Never over the words below it, however short the browser bars leave the screen
        const baseline = Math.min(c.height * 0.665, (copyTop() - 20) * (c.height / canvas.clientHeight));
        nameLine = 1 - baseline / c.height;
        x.fillText(world.name, c.width / 2, baseline);
      } else {
        // Half the name either side of the head
        // (set a little right of centre, where the hair is fuller)
        const gap = c.height * 0.44, margin = c.width * 0.045;
        const centre = c.width / 2 + c.height * 0.05;
        const half = c.width - centre - gap / 2 - margin;
        const mid = world.name.length / 2;
        const l = world.name.slice(0, mid), r = world.name.slice(mid);
        if (measure) { size = Math.min(size, fit(l, half), fit(r, half), c.height * 0.36); return; }
        font(size);
        x.textAlign = "right"; x.fillText(l, centre - gap / 2, c.height * 0.46);
        x.textAlign = "left"; x.fillText(r, centre + gap / 2, c.height * 0.46);
      }
      upload(names[i], c);
    });
    }
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    const aspect = canvas.width / canvas.height;
    compact = canvas.clientWidth < 1024 || aspect < 1.3;
    units = compact ? Math.min(1560, Math.max(1250, 760 / aspect)) : 1150;
    drawNames();
    if (!animate) frame(0);
  };

  // Pointer in 0…1, y up. Without one, the paint wanders over the face by itself.
  let pointer: [number, number] | null = null;
  let lastMove = -1e9;
  let brush: [number, number] = [0.2, 0.3];
  const lean: [number, number] = [0, 0];
  let clock = 0, owed = 0, current = 0;

  const eyeY = () => (compact ? 0.3 : 0.37);

  const paint = () => {
    const idle = clock - lastMove > 2.5;
    if (idle && !animate) return;
    const target: [number, number] = idle || !pointer
      ? [0.5 + 0.2 * Math.sin(clock * 0.9) * (compact ? 1.6 : 1), 1 - eyeY() - 0.04 + 0.2 * Math.sin(clock * 1.43 + 1)]
      : pointer;
    const ease = idle ? 0.06 : 0.28;
    const next: [number, number] = [brush[0] + (target[0] - brush[0]) * ease, brush[1] + (target[1] - brush[1]) * ease];
    const from = buffers[current], to = buffers[1 - current];
    gl.useProgram(trail.prog);
    gl.bindFramebuffer(gl.FRAMEBUFFER, to.fbo);
    gl.viewport(0, 0, TW, TH);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, from.tex);
    gl.uniform1i(trail.u("uPrev"), 0);
    gl.uniform4f(trail.u("uStroke"), brush[0], brush[1], next[0], next[1]);
    gl.uniform1f(trail.u("uAspect"), canvas.width / canvas.height);
    gl.uniform1f(trail.u("uTime"), clock);
    gl.uniform1f(trail.u("uRadius"), ready ? 0.23 : 0.0001);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    current = 1 - current;
    brush = next;
    lean[0] += (next[0] - 0.5 - lean[0]) * 0.05;
    lean[1] += (0.5 - next[1] - lean[1]) * 0.05;
  };

  const frame = (dt: number) => {
    if (dead) return;
    clock += Math.min(dt, 0.1);
    owed = Math.min(owed + dt, STEP * 4);
    while (owed >= STEP) { paint(); owed -= STEP; }
    if (ready) loaded = animate ? Math.min(1, loaded + dt * 1.6) : 1;

    const { prog, u } = compose;
    gl.useProgram(prog);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    [buffers[current].tex, ...images, ...names].forEach((t, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.uniform1i(u(["uTrail", "uImgA", "uImgB", "uNameA", "uNameB"][i]), i);
    });
    gl.activeTexture(gl.TEXTURE0);
    gl.uniform3fv(u("uBgA"), first.background);
    gl.uniform3fv(u("uBgB"), second.background);
    gl.uniform3fv(u("uPatA"), first.pattern);
    gl.uniform3fv(u("uPatB"), second.pattern);
    gl.uniform4f(u("uFaceA"), ...first.portrait.eyes, ...first.portrait.size);
    gl.uniform4f(u("uFaceB"), ...second.portrait.eyes, ...second.portrait.size);
    gl.uniform1f(u("uScaleB"), second.portrait.scale);
    gl.uniform1f(u("uAspect"), canvas.width / canvas.height);
    gl.uniform1f(u("uTime"), clock);
    gl.uniform1f(u("uUnits"), units);
    gl.uniform1f(u("uEyeY"), eyeY());
    gl.uniform1f(u("uFade"), compact ? nameLine : 0);
    gl.uniform1f(u("uLoaded"), loaded);
    gl.uniform2f(u("uLean"), lean[0], lean[1]);
    gl.uniform2f(u("uPx"), 1 / canvas.width, 1 / canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  resize();
  // The web font's stylesheet may arrive after us, so redraw whenever fonts finish
  const onFonts = () => { if (!dead) { drawNames(); if (!animate) frame(0); } };
  document.fonts?.addEventListener("loadingdone", onFonts);
  document.fonts?.load('700 100px "Space Grotesk"').then(onFonts, () => {});

  return {
    resize,
    frame,
    point(x: number, y: number) { pointer = [x, y]; lastMove = clock; },
    destroy() {
      dead = true;
      document.fonts?.removeEventListener("loadingdone", onFonts);
      [...images, ...names, ...buffers.map(b => b.tex)].forEach(t => gl.deleteTexture(t));
      buffers.forEach(b => gl.deleteFramebuffer(b.fbo));
      gl.deleteBuffer(quad);
      gl.deleteProgram(trail.prog);
      gl.deleteProgram(compose.prog);
    },
  };
}
