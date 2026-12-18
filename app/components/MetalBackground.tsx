"use client";

import { useEffect, useRef } from "react";

import { usePreferences } from "./LanguageThemeProvider";

/* Real-metal background: a custom WebGL fragment shader (no library).
   Anisotropic brushed grain + environment reflection bands, with a
   specular light that follows the pointer (smoothed with lerp).
   Mounted only in the metal theme, so dark/light pay nothing.
   Performance: DPR capped at 1.25, redraws only while the light is
   moving (plus a slow idle drift), pauses on hidden tabs, renders a
   single static frame for prefers-reduced-motion, and falls back to
   a static steel gradient if WebGL is unavailable. */

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

const FRAG = `precision highp float;
uniform vec2 r;
uniform vec2 m;
uniform float t;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=uv;p.x*=r.x/r.y;
  /* anisotropic brushed grain: stretched noise, fine horizontal lines */
  float brush=noise(vec2(p.x*900.,p.y*6.))*.5
             +noise(vec2(p.x*2400.,p.y*18.))*.5;
  vec2 n=vec2((brush-.5)*.35,(noise(p*vec2(8.,160.))-.5)*.06);
  /* pointer light */
  vec2 lp=m/r;lp.x*=r.x/r.y;
  vec2 ld=normalize(lp-p+vec2(.001));
  float diff=max(dot(normalize(vec3(n,1.)),normalize(vec3(ld,.65))),0.);
  float spec=pow(diff,42.)*1.1+pow(diff,6.)*.28;
  /* environment reflection bands, warped by the grain normal */
  float env=.30+.26*sin((uv.y+n.y*2.2)*9.4+t*.05)
               +.16*sin((uv.x+n.x*1.6)*5.2+1.7);
  float vig=1.-.38*distance(uv,vec2(.5));
  /* keep luminance in a dark-steel range so UI text stays readable */
  float v=clamp((env+spec)*vig+(brush-.5)*.07,0.,1.)*.62;
  vec3 col=mix(vec3(.04,.05,.06),vec3(.88,.92,.96),v);
  col+=vec3(.015,.025,.035)*spec;
  gl_FragColor=vec4(col,1.);
}`;

export default function MetalBackground() {
  const { theme } = usePreferences();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  /* theme can only be "metal" when the flag is on, or via ?theme=metal preview */
  const active = theme === "metal";

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    }) as WebGLRenderingContext | null;
    if (!gl) return; /* CSS gradient fallback stays visible */

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(program, "r");
    const uM = gl.getUniformLocation(program, "m");
    const uT = gl.getUniformLocation(program, "t");

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    /* light position in 0..1 viewport coords, lerped toward target */
    let tx = 0.7, ty = 0.65, x = tx, y = ty;
    let raf = 0;
    let running = false;
    let lastDraw = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(1, Math.round(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.round(window.innerHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now: number) => {
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform2f(uM, x * canvas.width, y * canvas.height);
      gl.uniform1f(uT, now / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      lastDraw = now;
    };

    const frame = (now: number) => {
      raf = 0;
      if (document.hidden) { running = false; return; }
      const dx = tx - x, dy = ty - y;
      const moving = Math.abs(dx) > 0.0004 || Math.abs(dy) > 0.0004;
      x += dx * 0.08;
      y += dy * 0.08;
      /* redraw while light moves; otherwise slow idle drift at ~4fps */
      if (moving || now - lastDraw > 250) draw(now);
      if (moving || !reduced) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
      }
    };
    const kick = () => {
      if (!running && !document.hidden) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };

    const onPointer = (event: PointerEvent) => {
      tx = event.clientX / window.innerWidth;
      ty = 1 - event.clientY / window.innerHeight;
      kick();
    };
    const onResize = () => { resize(); draw(performance.now()); kick(); };
    const onVisibility = () => { if (!document.hidden) kick(); };

    resize();
    draw(performance.now());
    if (!reduced) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      kick();
    }
    window.addEventListener("resize", onResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      className="metal_background"
      aria-hidden="true"
    />
  );
}
