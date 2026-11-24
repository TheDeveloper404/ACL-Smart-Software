'use client';

import { useEffect, useRef } from 'react';

// Câmp decorativ de cifre 0/1 (WebGL 1, un singur draw de puncte, fără dependențe).
// hero / contact: valuri lente de luminozitate, cifrele se dau la o parte de cursor și lasă o urmă, o undă la încărcare.
// footer: curenți lenți, cifrele se dau la o parte de cursor.
// Se oprește în afara ecranului / tab ascuns; un cadru static la reduce-motion; nu pornește pe GPU software.

type Variant = 'hero' | 'footer';
type State = 'off' | 'live' | 'static';

const CELL: Record<Variant, number> = { hero: 22, footer: 20 };
const TRAIL = 16;

const VERTEX = `
precision highp float;
attribute vec2 aPos;
attribute float aGlyph;
attribute float aSeed;
uniform vec2 uSize;
uniform float uTime, uDpr, uCell, uMode, uRipple;
uniform vec3 uPointer;
uniform vec3 uTrail[${TRAIL}];
varying float vAlpha, vGlyph, vHeat;
float segment(vec2 p, vec2 a, vec2 b) { vec2 ab = b - a; float t = clamp(dot(p - a, ab) / max(dot(ab, ab), .001), 0., 1.); return length(p - a - t * ab); }
void main() {
  vec2 p = aPos;
  float heat = 0.;
  if (uMode > .5) {
    p.x += sin(aPos.y * .012 - uTime * .5) * 2.;
    p.y += sin(aPos.x * .010 + aPos.y * .004 - uTime * .4) * 2.;
  }
  // Cifrele se dau la o parte din calea cursorului și se aprind (hero, contact și footer).
  vec2 away = p - uPointer.xy;
  float d = length(away);
  float near = exp(-pow(d / 140., 2.)) * uPointer.z;
  p += away / max(d, 1.) * near * 14.;
  heat = near * .8;
  if (uMode < .5) {
    for (int i = 0; i < ${TRAIL - 1}; i++) {
      float life = min(uTrail[i].z, uTrail[i + 1].z);
      if (life > 0.) heat = max(heat, exp(-pow(segment(p, uTrail[i].xy, uTrail[i + 1].xy) / 26., 2.)) * life);
    }
    if (uRipple >= 0.) {
      float dist = length(p - uSize * vec2(.62, .45));
      float ring = exp(-pow((dist - uRipple * 620.) / 70., 2.)) * (1. - smoothstep(1.6, 2.8, uRipple));
      heat = max(heat, ring * .7);
    }
  }
  float w = .5 + .3 * sin(p.x * .011 + p.y * .008 - uTime * .6) + .2 * sin(-p.x * .007 + p.y * .012 - uTime * .37);
  float twinkle = .75 + .25 * sin(uTime * (.5 + aSeed * 1.3) + aSeed * 40.);
  vAlpha = (.05 + .24 * pow(w, 1.8)) * twinkle + heat * .8;
  vHeat = heat;
  vGlyph = aGlyph;
  gl_Position = vec4((p / uSize * 2. - 1.) * vec2(1., -1.), 0., 1.);
  gl_PointSize = uCell * .7 * uDpr;
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D uAtlas;
uniform vec3 uColor;
varying float vAlpha, vGlyph, vHeat;
void main() {
  float a = texture2D(uAtlas, vec2((gl_PointCoord.x + vGlyph) * .5, gl_PointCoord.y)).a * clamp(vAlpha, 0., 1.);
  gl_FragColor = vec4(mix(uColor, vec3(1.), clamp(vHeat, 0., 1.) * .3) * a, a);
}`;

function softwareRenderer(gl: WebGLRenderingContext) {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  return /swiftshader|llvmpipe|softpipe|lavapipe|software|basic render/i.test(name);
}

/** Culoarea --accent (poate fi oklch) convertită în RGB 0..1 prin canvas 2D. */
function accentColor(element: Element): [number, number, number] {
  const value = getComputedStyle(element).getPropertyValue('--accent').trim();
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!ctx || !value) return [.78, .96, .2];
  // Culoare cunoscută întâi: dacă browserul nu înțelege valoarea (ex. oklch), rămâne lime, nu negru.
  ctx.fillStyle = '#c7f533';
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return a ? [r / 255, g / 255, b / 255] : [.78, .96, .2];
}

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

function start(canvas: HTMLCanvasElement, variant: Variant): () => void {
  const setState = (state: State) => { canvas.dataset.state = state; };
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  if (!gl || gl.isContextLost() || softwareRenderer(gl)) {
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    setState('off');
    return () => {};
  }
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vs || !fs || !program) { setState('off'); return () => {}; }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { setState('off'); return () => {}; }
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  // Atlas cu două glife: „0” în stânga, „1” în dreapta.
  const glyphSize = 64;
  const atlas = document.createElement('canvas');
  atlas.width = glyphSize * 2;
  atlas.height = glyphSize;
  const actx = atlas.getContext('2d');
  if (!actx) { setState('off'); return () => {}; }
  actx.fillStyle = '#fff';
  actx.font = `600 ${glyphSize * .78}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  actx.textAlign = 'center';
  actx.textBaseline = 'middle';
  actx.fillText('0', glyphSize * .5, glyphSize * .54);
  actx.fillText('1', glyphSize * 1.5, glyphSize * .54);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const loc = {
    size: gl.getUniformLocation(program, 'uSize'), time: gl.getUniformLocation(program, 'uTime'),
    dpr: gl.getUniformLocation(program, 'uDpr'), cell: gl.getUniformLocation(program, 'uCell'),
    mode: gl.getUniformLocation(program, 'uMode'), ripple: gl.getUniformLocation(program, 'uRipple'),
    pointer: gl.getUniformLocation(program, 'uPointer'), trail: gl.getUniformLocation(program, 'uTrail'),
    color: gl.getUniformLocation(program, 'uColor'),
  };
  const [r, g, b] = accentColor(canvas);
  gl.uniform3f(loc.color, r, g, b);
  gl.uniform1f(loc.mode, variant === 'footer' ? 1 : 0);
  const buffer = gl.createBuffer();
  const attributes = ['aPos', 'aGlyph', 'aSeed'].map(name => gl.getAttribLocation(program, name));

  const cell = CELL[variant];
  let width = 0, height = 0, count = 0;
  function layout() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(loc.size, width, height);
    gl!.uniform1f(loc.dpr, dpr);
    gl!.uniform1f(loc.cell, cell);
    const cols = Math.ceil(width / cell), rows = Math.ceil(height / cell);
    const data: number[] = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const seed = hash(x, y);
      if (seed < .22) continue;
      data.push(x * cell + cell / 2, y * cell + cell / 2, hash(y, x) > .5 ? 1 : 0, seed);
    }
    count = data.length / 4;
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer);
    gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array(data), gl!.STATIC_DRAW);
    const stride = 4 * 4;
    [[2, 0], [1, 2], [1, 3]].forEach(([size, offset], i) => {
      const at = attributes[i];
      if (at < 0) return;
      gl!.enableVertexAttribArray(at);
      gl!.vertexAttribPointer(at, size, gl!.FLOAT, false, stride, offset * 4);
    });
  }

  const trail = new Float32Array(TRAIL * 3);
  const stamps = new Array<number>(TRAIL).fill(-1e9);
  const pointer = { x: -1e4, y: -1e4, strength: 0, target: 0 };
  let begin = performance.now();
  let frame = 0;
  let visible = true;
  let rippleFrom = -1;
  let lost = false;
  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer: fine)').matches;
  const reduced = () => reducedQuery.matches || document.body.dataset.reduceMotion === 'true';
  // Respingerea se oprește când cursorul iese din fereastră sau pagina se derulează sub el.
  const release = () => { pointer.target = 0; };

  function draw(now: number) {
    const time = (now - begin) / 1000;
    gl!.uniform1f(loc.time, time);
    gl!.uniform1f(loc.ripple, rippleFrom >= 0 && !reduced() ? (now - rippleFrom) / 1000 : -1);
    for (let i = 0; i < TRAIL; i++) trail[i * 3 + 2] = Math.min(1, Math.max(0, 1 - (now - stamps[i]) / 900));
    gl!.uniform3fv(loc.trail, trail);
    pointer.strength += (pointer.target - pointer.strength) * .08;
    gl!.uniform3f(loc.pointer, pointer.x, pointer.y, pointer.strength);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.drawArrays(gl!.POINTS, 0, count);
  }

  function loop(now: number) {
    frame = 0;
    if (rippleFrom >= 0 && now - rippleFrom > 3000) rippleFrom = -1;
    draw(now);
    schedule();
  }

  function schedule() {
    if (frame || lost) return;
    if (reduced()) { setState('static'); draw(begin + 8000); return; }
    if (!visible || document.hidden) return;
    setState('live');
    frame = requestAnimationFrame(loop);
  }

  function stop() { if (frame) cancelAnimationFrame(frame); frame = 0; }
  function refresh() { stop(); schedule(); }

  function onPointer(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
    pointer.x = x; pointer.y = y; pointer.target = inside ? 1 : 0;
    if (variant === 'footer' || !inside) return;
    trail.copyWithin(0, 3);
    stamps.copyWithin(0, 1);
    trail[(TRAIL - 1) * 3] = x;
    trail[(TRAIL - 1) * 3 + 1] = y;
    stamps[TRAIL - 1] = performance.now();
  }

  layout();
  if (variant === 'hero') rippleFrom = performance.now();
  schedule();

  // Setarea width/height golește canvas-ul: redesenăm imediat, ca să nu apară un cadru gol.
  const resize = new ResizeObserver(() => { if (lost) return; layout(); draw(reduced() ? begin + 8000 : performance.now()); });
  resize.observe(canvas);
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
  intersection.observe(canvas);
  const motion = new MutationObserver(refresh);
  motion.observe(document.body, { attributes: true, attributeFilter: ['data-reduce-motion'] });
  reducedQuery.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  if (finePointer) window.addEventListener('pointermove', onPointer, { passive: true });
  if (finePointer) {
    window.addEventListener('scroll', release, { passive: true });
    document.documentElement.addEventListener('pointerleave', release);
  }
  const onLost = (event: Event) => { event.preventDefault(); lost = true; stop(); setState('off'); };
  canvas.addEventListener('webglcontextlost', onLost);

  return () => {
    stop();
    resize.disconnect();
    intersection.disconnect();
    motion.disconnect();
    reducedQuery.removeEventListener('change', refresh);
    document.removeEventListener('visibilitychange', refresh);
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('scroll', release);
    document.documentElement.removeEventListener('pointerleave', release);
    canvas.removeEventListener('webglcontextlost', onLost);
    // Nu pierdem contextul: canvas-ul poate fi remontat (StrictMode, HMR) și ar primi același context, pierdut.
    gl.deleteBuffer(buffer);
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    begin = 0;
  };
}

export default function GlyphField({ variant = 'hero' }: { variant?: Variant }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => (ref.current ? start(ref.current, variant) : undefined), [variant]);
  return <canvas ref={ref} className={`glyph-field glyph-field-${variant}`} aria-hidden="true" data-state="off" />;
}
