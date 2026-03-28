import { useRef, useEffect, useCallback } from "react";

type MoonState = "idle" | "generating";

interface MoonIconProps {
  size?: number;
  state?: MoonState;
  darkMode?: boolean;
  className?: string;
}

// ── Shaders ─────────────────────────────────────────────────────

const VERT = `
attribute vec2 aPos;
varying vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUV;

uniform float uTime;
uniform float uGlow;
uniform float uDark;
uniform float uPx;

const float R = 0.42;
const float r = 0.357;
const float offX = 0.147;
const float TILT = 0.2618;

vec2 rot(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c*p.x - s*p.y, s*p.x + c*p.y);
}

float atmo(float t, float f1, float f2, float f3) {
  return sin(t*f1)*0.5 + sin(t*f2+1.7)*0.3 + sin(t*f3+3.1)*0.2;
}

void main() {
  vec2 uv = vUV - 0.5;
  vec2 p = rot(uv, -TILT);
  float px = uPx * 1.5;

  float dOuter = length(p) - R;
  float dInner = length(p - vec2(offX, 0.0)) - r;
  float dCrescent = max(dOuter, -dInner);

  float crescentMask = 1.0 - smoothstep(-px, px, dCrescent);
  float moonMask = 1.0 - smoothstep(-px, px*0.5, dOuter);
  float darkMask = smoothstep(-px, px*2.0, dCrescent);
  float darkMoonMask = darkMask * moonMask;

  float breathEdge = atmo(uTime, 0.883, 0.557, 0.356);
  float breathEarth = atmo(uTime, 0.273, 0.434, 0.171);
  float breathHalo = atmo(uTime, 0.191, 0.327, 0.509);
  float breathFace = atmo(uTime, 0.631, 0.419, 0.237);

  // Face
  float faceLum = mix(0.78, 1.0, smoothstep(-R*0.8, offX*1.2, p.x));
  faceLum *= 1.0 + breathFace * 0.018;
  faceLum *= 1.0 - pow(abs(p.y)/R, 3.0) * 0.08;

  vec3 faceBase = mix(vec3(0.96,0.94,0.91), vec3(0.92,0.90,0.86), uDark);
  vec3 faceColor = faceBase * faceLum;
  float warmZone = smoothstep(-R*0.3, offX, p.x);
  faceColor *= mix(vec3(1.0), vec3(1.02,1.005,0.97), warmZone);

  // Luminous edge
  float dTerm = abs(dInner);
  float termSide = 1.0 - smoothstep(-px*2.0, px*4.0, dInner);
  float nearOuter = 1.0 - smoothstep(-px, R*0.15, dOuter);
  float edgeBreath = 1.0 + breathEdge * 0.08;

  float edgeSharp = exp(-dTerm/(px*2.5)) * 0.92;
  float edgeMed = exp(-dTerm/(R*0.06)) * 0.55;
  float edgeWide = exp(-dTerm/(R*0.16)) * 0.25;
  float edgeTotal = (edgeSharp + edgeMed + edgeWide) * termSide * nearOuter * edgeBreath;
  edgeTotal *= 1.0 + uGlow * 0.3;
  vec3 edgeColor = vec3(1.0, 0.99, 0.97);

  // Atmospheric halo
  float haloBase = exp(-max(0.0,dOuter)/(R*(0.25+breathHalo*0.03)));
  float haloCresc = exp(-max(0.0,dCrescent)/(R*0.35));
  float halo = haloCresc*0.5 + haloBase*0.15;
  halo *= smoothstep(-px, px*3.0, dCrescent);
  halo *= 1.0 - smoothstep(R*0.2, R, max(0.0,dOuter));
  halo *= mix(0.025, 0.045, uDark);
  halo *= 1.0 + uGlow * 1.5;
  vec3 haloColor = mix(vec3(0.95,0.93,0.89), vec3(0.90,0.88,0.84), uDark);

  // Edge bleed
  float bleedDist = max(0.0, -dInner);
  float bleed = exp(-bleedDist/(R*0.1)) * darkMoonMask * 0.07;
  bleed *= 1.0 + uGlow * 5.0;

  // Earthshine
  float esBreath = 1.0 + breathEarth * 0.3;
  float esBase = mix(0.02, 0.014, uDark) * esBreath;
  float earthshine = (esBase + uGlow*0.16) * darkMoonMask;
  vec3 esColor = mix(vec3(0.32,0.35,0.40), vec3(0.65,0.70,0.78), uDark);

  // Inner glow
  vec2 glowCenter = vec2(offX*1.5, 0.0);
  float dGlow = length(p - glowCenter);
  float glowCore = exp(-dGlow*dGlow/(R*R*0.12)) * 0.92;
  float glowMid = exp(-dGlow*dGlow/(R*R*0.28)) * 0.45;
  float glowWide = exp(-dGlow*dGlow/(R*R*0.55)) * 0.18;
  float innerGlow = (glowCore + glowMid + glowWide) * darkMoonMask * uGlow;
  vec3 glowColor = vec3(0.96, 0.91, 0.82);
  float discReveal = moonMask * uGlow * 0.04;

  float outerSoft = 1.0 - smoothstep(-px*0.3, px*3.0, dOuter);

  // Composite
  vec3 color = vec3(0.0);
  float alpha = 0.0;

  color += haloColor * halo; alpha += halo;
  vec3 discColor = mix(vec3(0.3,0.28,0.25), vec3(0.6,0.57,0.53), uDark);
  color += discColor * discReveal; alpha += discReveal;
  color += esColor * earthshine; alpha += earthshine * 1.5;
  color += glowColor * innerGlow; alpha += innerGlow;
  color += edgeColor * bleed * 0.7; alpha += bleed;
  color += faceColor * crescentMask; alpha += crescentMask;
  color += edgeColor * edgeTotal; alpha += edgeTotal * 0.7;

  alpha *= outerSoft; color *= outerSoft;
  float haloAlpha = halo * (1.0-outerSoft) * 0.7;
  color += haloColor * haloAlpha; alpha += haloAlpha;

  gl_FragColor = vec4(clamp(color,0.0,1.0), clamp(alpha,0.0,1.0));
}`;

// ── Component ───────────────────────────────────────────────────

export function MoonIcon({ size = 32, state = "idle", darkMode = true, className }: MoonIconProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<{
    gl: WebGLRenderingContext;
    uTime: WebGLUniformLocation | null;
    uGlow: WebGLUniformLocation | null;
    uDark: WebGLUniformLocation | null;
    uPx: WebGLUniformLocation | null;
  } | null>(null);
  const animRef = useRef<{
    elapsed: number;
    glowVal: number;
    glowPhase: number;
    lastTime: number;
    raf: number;
    state: "idle" | "gen" | "fade";
  }>({ elapsed: 0, glowVal: 0, glowPhase: 0, lastTime: 0, raf: 0, state: "idle" });

  // Pixel ratio for sharp rendering
  const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
  const pxSize = Math.round(size * dpr);

  const initGL = useCallback((canvas: HTMLCanvasElement) => {
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false });
    if (!gl) return null;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(prog));
      return null;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    return {
      gl,
      uTime: gl.getUniformLocation(prog, "uTime"),
      uGlow: gl.getUniformLocation(prog, "uGlow"),
      uDark: gl.getUniformLocation(prog, "uDark"),
      uPx: gl.getUniformLocation(prog, "uPx"),
    };
  }, []);

  // Init WebGL on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    glRef.current = initGL(canvas);
  }, [initGL]);

  // Sync prop state → animation state
  useEffect(() => {
    const a = animRef.current;
    if (state === "generating") {
      a.state = "gen";
      a.glowPhase = 0;
    } else if (a.state === "gen") {
      a.state = "fade";
    } else {
      a.state = "idle";
    }
  }, [state]);

  // Animation loop
  useEffect(() => {
    const a = animRef.current;

    const tick = (ts: number) => {
      const dt = a.lastTime ? (ts - a.lastTime) / 1000 : 0.016;
      a.lastTime = ts;
      a.elapsed += dt;

      // Glow envelope
      if (a.state === "gen") {
        a.glowPhase += dt;
        const t = (a.glowPhase % 7.5) / 7.5;
        if (t < 0.33) a.glowVal = 1 - Math.pow(1 - t / 0.33, 2.8);
        else if (t < 0.44) a.glowVal = 1;
        else if (t < 0.84) a.glowVal = 1 - Math.pow((t - 0.44) / 0.4, 1.5);
        else a.glowVal = 0;
      } else if (a.state === "fade") {
        a.glowVal *= Math.pow(0.08, dt);
        if (a.glowVal < 0.003) { a.glowVal = 0; a.state = "idle"; }
      } else {
        a.glowVal = 0;
      }

      // Render
      const ctx = glRef.current;
      if (!ctx) { a.raf = requestAnimationFrame(tick); return; }
      const { gl, uTime, uGlow, uDark, uPx } = ctx;

      gl.viewport(0, 0, pxSize, pxSize);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, a.elapsed);
      gl.uniform1f(uGlow, a.glowVal);
      gl.uniform1f(uDark, darkMode ? 1 : 0);
      gl.uniform1f(uPx, 1 / pxSize);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      a.raf = requestAnimationFrame(tick);
    };

    a.raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(a.raf);
  }, [pxSize, darkMode]);

  return (
    <canvas
      ref={canvasRef}
      width={pxSize}
      height={pxSize}
      className={className}
      style={{ width: size, height: size, display: "block" }}
    />
  );
}
