'use client';

import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_grain;
uniform vec3 u_bg;
uniform vec3 u_accent;
uniform vec2 u_mouse;
uniform float u_isDark;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = gl_FragCoord.xy / 32.0;

  // 45-degree rotated diamond Jali lattice
  vec2 rot = vec2(p.x + p.y, p.x - p.y);
  vec2 f = abs(fract(rot) - 0.5);
  float dLine = 1.0 - smoothstep(0.02, 0.065, min(f.x, f.y));

  // Center bindu micro-dots inside each diamond cell
  float dotCenter = 1.0 - smoothstep(0.05, 0.09, length(f - vec2(0.5)));

  // Slow sweeping diagonal highlight band + mouse nudge
  float sweepPos = fract(u_time * 0.14) * 2.4 - 0.7;
  float diag = uv.x * 0.75 + uv.y * 0.55 - (u_mouse.x - 0.5) * 0.15;
  float band = exp(-pow((diag - sweepPos) * 4.2, 2.0));

  vec3 baseLineCol = mix(u_bg, u_isDark > 0.5 ? vec3(1.0) : vec3(0.0), 0.10);
  vec3 col = mix(u_bg, baseLineCol, dLine * 0.8 + dotCenter * 0.5);
  col = mix(col, u_accent, (dLine * 0.75 + dotCenter * 0.9) * band * 0.85);
  col = mix(col, mix(u_bg, u_accent, 0.12), band * 0.35);

  float grain = (hash21(gl_FragCoord.xy) - 0.5) * u_grain * 0.11;
  gl_FragColor = vec4(clamp(col + grain, 0.0, 1.0), 1.0);
}
`;

export interface JaliLatticeShimmerCanvasProps {
  className?: string;
  grain?: number;
  mousePosRef?: React.MutableRefObject<{ x: number; y: number }>;
}

export function JaliLatticeShimmerCanvas({
  className = 'w-full h-full',
  grain = 0.0,
  mousePosRef,
}: JaliLatticeShimmerCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const internalMouse = useRef({ x: 0.5, y: 0.5, currentX: 0.5, currentY: 0.5 });
  const isDarkRef = useRef<boolean>(true);

  // Synchronize theme with DOM classList
  useEffect(() => {
    const checkDark = () => document.documentElement.classList.contains('dark');
    isDarkRef.current = checkDark();

    const observer = new MutationObserver(() => {
      isDarkRef.current = checkDark();
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      }) || (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (!gl) return;

    // Compile Vertex Shader
    const vs = gl.createShader(gl.VERTEX_SHADER);
    if (!vs) return;
    gl.shaderSource(vs, VERTEX_SHADER);
    gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
      console.warn('VS Error:', gl.getShaderInfoLog(vs));
      return;
    }

    // Compile Fragment Shader
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    if (!fs) return;
    gl.shaderSource(fs, FRAGMENT_SHADER);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
      console.warn('FS Error:', gl.getShaderInfoLog(fs));
      return;
    }

    // Link Program
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('Program Link Error:', gl.getProgramInfoLog(prog));
      return;
    }

    // Quad Buffer covering full screen
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1,
      ]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniform Locations
    const uResLoc = gl.getUniformLocation(prog, 'u_resolution');
    const uTimeLoc = gl.getUniformLocation(prog, 'u_time');
    const uGrainLoc = gl.getUniformLocation(prog, 'u_grain');
    const uBgLoc = gl.getUniformLocation(prog, 'u_bg');
    const uAccentLoc = gl.getUniformLocation(prog, 'u_accent');
    const uMouseLoc = gl.getUniformLocation(prog, 'u_mouse');
    const uIsDarkLoc = gl.getUniformLocation(prog, 'u_isDark');

    let rafId: number;
    let t = 0;
    let last = performance.now();

    const render = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayWidth = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const displayHeight = Math.max(1, Math.floor(canvas.clientHeight * dpr));

      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
        gl.viewport(0, 0, displayWidth, displayHeight);
      }

      const delta = (now - last) / 1000;
      last = now;
      t += delta * 0.2;

      // Mouse position smoothing
      const targetM = mousePosRef?.current || internalMouse.current;
      const m = internalMouse.current;
      m.currentX += (targetM.x - m.currentX) * 0.06;
      m.currentY += (targetM.y - m.currentY) * 0.06;

      gl.useProgram(prog);

      if (uResLoc) gl.uniform2f(uResLoc, canvas.width, canvas.height);
      if (uTimeLoc) gl.uniform1f(uTimeLoc, t);
      if (uGrainLoc) gl.uniform1f(uGrainLoc, grain);

      const isDark = isDarkRef.current;
      if (uIsDarkLoc) gl.uniform1f(uIsDarkLoc, isDark ? 1.0 : 0.0);

      if (uBgLoc) {
        if (isDark) {
          // Obsidian Dark (#0A0A0A)
          gl.uniform3fv(uBgLoc, [0.039, 0.039, 0.039]);
        } else {
          // Crisp White / Warm Alabaster (#FAF9F6)
          gl.uniform3fv(uBgLoc, [0.980, 0.976, 0.965]);
        }
      }

      if (uAccentLoc) {
        // Saffron #EA580C
        gl.uniform3fv(uAccentLoc, [0.918, 0.345, 0.047]);
      }

      if (uMouseLoc) {
        gl.uniform2f(uMouseLoc, m.currentX, m.currentY);
      }

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(prog);
    };
  }, [grain, mousePosRef]);

  return <canvas ref={canvasRef} className={className} />;
}

export default JaliLatticeShimmerCanvas;
