import { Mesh, Program, Renderer, Transform, Triangle } from 'ogl';
import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`;

const FRAGMENT_SHADER = `precision highp float;
uniform vec2 uR;
uniform float uT;
uniform vec2 uV;
uniform float uS;
uniform float uTw;
uniform float uDe;
uniform float uMs;
uniform float uB;
uniform int uIt;
uniform vec3 uColorLow;
uniform vec3 uColorHigh;
uniform vec3 uBgColor;
uniform vec4 uFadeShape;

float h(vec2 p){
  return sin(p.x+sin(p.y+uT*uV.x))*sin(p.y*p.x*0.1+uT*uV.y);
}

float fadeAlpha(float d){
  float t=clamp(1.0-d,0.0,1.0);
  return t*t*(3.0-2.0*t);
}

void main(){
  vec2 frag=gl_FragCoord.xy/uR;
  vec2 p=frag-0.5;
  p.x*=uR.x/uR.y;
  p*=uS;

  float ms=uT*uMs*0.1;
  vec2 d=vec2(sin(ms),cos(ms))*0.1;
  float kt=uTw*0.01;
  float kd=1.0/uDe;

  vec2 e=vec2(0.05,0.);
  vec2 r=vec2(0.);
  for(int i=0;i<24;i++){
    if(i>=uIt)break;
    float a=h(p);
    float b=h(p+e.xy);
    float c=h(p+e.yx);
    vec2 q=vec2(b-a,c-a)*20.;
    p+=vec2(-q.y,q.x)*kt+q*kd+d;
    r=q;
  }

  float t=clamp(length(r)*0.5,0.0,1.0);
  vec3 col=mix(uColorLow,uColorHigh,t)*uB;

  vec2 ndc=vec2(frag.x,1.0-frag.y);
  float aspect=uR.x/uR.y;
  float dx=((ndc.x-uFadeShape.x)*aspect)/uFadeShape.z;
  float dy=(ndc.y-uFadeShape.y)/uFadeShape.w;
  float fa=fadeAlpha(sqrt(dx*dx+dy*dy));

  vec3 outColor=mix(uBgColor,col,fa);
  gl_FragColor=vec4(outColor,1.0);
}`;

const DEFAULTS = {
  flowSpeed: [0.1, 0.2],
  iterations: 14,
  scale: 6,
  brightness: 1,
  colorLowA: [0.18, 0.2, 0.3],
  colorHighA: [0.55, 0.38, 0.32],
  fadeRx: 1.4,
  fadeRy: 0.6,
  fadeCx: 0.5,
  fadeCy: 0.0,
};

function parseColor(input) {
  const s = input.trim();
  if (s.startsWith('#')) {
    let hex = s.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split('')
        .map((c) => c + c)
        .join('');
    }
    if (hex.length !== 6) return null;
    const n = parseInt(hex, 16);
    if (Number.isNaN(n)) return null;
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  const m = s.match(/(\d+(?:\.\d+)?)/g);
  if (!m || m.length < 3) return null;
  return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255];
}

function readBgColor(el) {
  const styles = getComputedStyle(el);
  const varVal = styles.getPropertyValue('--background').trim();
  const parsed = varVal ? parseColor(varVal) : null;
  if (parsed) return parsed;
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;width:0;height:0;background:var(--background);';
  el.appendChild(probe);
  const raw = getComputedStyle(probe).backgroundColor;
  el.removeChild(probe);
  return parseColor(raw) ?? [1, 1, 1];
}

export default function ShaderFlow(props) {
  const containerRef = useRef(null);
  const propsRef = useRef(props);

  useEffect(() => {
    propsRef.current = props;
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const desktopQuery = window.matchMedia('(min-width: 768px)');
    let disposed = false;
    let lazyObserver;
    let idleId = 0;
    let idleTimer = 0;
    let cleanupWebGL;

    const mountWebGL = () => {
      if (disposed || cleanupWebGL || !desktopQuery.matches) return;

      let renderer;
      let gl;
      let geometry;
      let program;

      try {
        renderer = new Renderer({
          dpr: Math.min(window.devicePixelRatio || 1, 1),
          alpha: false,
          antialias: false,
          powerPreference: 'high-performance',
        });
        gl = renderer.gl;
        if (!gl) {
          return;
        }

        gl.canvas.style.width = '100%';
        gl.canvas.style.height = '100%';
        gl.canvas.style.display = 'block';
        el.appendChild(gl.canvas);

        geometry = new Triangle(gl);
        program = new Program(gl, {
          vertex: VERTEX_SHADER,
          fragment: FRAGMENT_SHADER,
          uniforms: {
            uT: { value: 0 },
            uR: { value: [1, 1] },
            uV: { value: [...DEFAULTS.flowSpeed] },
            uS: { value: DEFAULTS.scale },
            uTw: { value: 50 },
            uDe: { value: 200 },
            uMs: { value: 2.5 },
            uB: { value: DEFAULTS.brightness },
            uIt: { value: DEFAULTS.iterations },
            uColorLow: { value: [...DEFAULTS.colorLowA] },
            uColorHigh: { value: [...DEFAULTS.colorHighA] },
            uBgColor: { value: readBgColor(document.documentElement) },
            uFadeShape: {
              value: [DEFAULTS.fadeCx, DEFAULTS.fadeCy, DEFAULTS.fadeRx, DEFAULTS.fadeRy],
            },
          },
        });

        if (!program.uniformLocations) {
          if (gl.canvas.parentElement === el) el.removeChild(gl.canvas);
          return;
        }
      } catch {
        return;
      }

      const mesh = new Mesh(gl, { geometry, program });
      const scene = new Transform();
      mesh.setParent(scene);

      const syncUniforms = (tValue) => {
        const c = propsRef.current;
        const isDark = document.documentElement.classList.contains('dark');
        const resolvedBrightness = isDark
          ? (c.darkBrightness ?? c.brightness ?? DEFAULTS.brightness)
          : (c.brightness ?? DEFAULTS.brightness);
        program.uniforms.uT.value = tValue;
        program.uniforms.uV.value = [...(c.flowSpeed ?? DEFAULTS.flowSpeed)];
        program.uniforms.uS.value = c.scale ?? DEFAULTS.scale;
        program.uniforms.uB.value = resolvedBrightness;
        program.uniforms.uIt.value = c.iterations ?? DEFAULTS.iterations;
        program.uniforms.uColorLow.value = [...(c.colorLowA ?? DEFAULTS.colorLowA)];
        program.uniforms.uColorHigh.value = [...(c.colorHighA ?? DEFAULTS.colorHighA)];
        program.uniforms.uFadeShape.value = [
          c.fadeCx ?? DEFAULTS.fadeCx,
          c.fadeCy ?? DEFAULTS.fadeCy,
          c.fadeRx ?? DEFAULTS.fadeRx,
          c.fadeRy ?? DEFAULTS.fadeRy,
        ];
      };

      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      let reducedMotion = motionQuery.matches;
      let raf = 0;
      let visible = document.visibilityState === 'visible';
      let onScreen = true;
      let lastW = 0;
      let lastH = 0;
      const t0 = performance.now();

      const renderFrame = () => {
        syncUniforms(reducedMotion ? 4 : (performance.now() - t0) / 1000);
        renderer.render({ scene });
      };

      const onResize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        if (!w || !h || (w === lastW && h === lastH)) return;
        lastW = w;
        lastH = h;
        renderer.setSize(w, h);
        program.uniforms.uR.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
        // WebGL clears the drawing buffer on resize; redraw immediately to prevent blank flashes
        renderFrame();
      };

      onResize();
      const ro = new ResizeObserver(onResize);
      ro.observe(el);

      const onVisibility = () => {
        visible = document.visibilityState === 'visible';
      };
      document.addEventListener('visibilitychange', onVisibility);

      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) onScreen = entry.isIntersecting;
        },
        { rootMargin: '100px' }
      );
      io.observe(el);

      const syncBg = () => {
        program.uniforms.uBgColor.value = readBgColor(document.documentElement);
        if (reducedMotion) renderFrame();
      };
      const themeObserver = new MutationObserver(syncBg);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'data-theme', 'style'],
      });
      syncBg();

      let lastDraw = 0;
      const tick = (now = performance.now()) => {
        if (reducedMotion) return;
        if (visible && onScreen && now - lastDraw >= 33) {
          lastDraw = now;
          renderFrame();
        }
        raf = requestAnimationFrame(tick);
      };

      const onMotionChange = (e) => {
        reducedMotion = e.matches;
        cancelAnimationFrame(raf);
        if (reducedMotion) {
          renderFrame();
        } else {
          raf = requestAnimationFrame(tick);
        }
      };
      motionQuery.addEventListener('change', onMotionChange);

      if (reducedMotion) {
        renderFrame();
      } else {
        raf = requestAnimationFrame(tick);
      }

      cleanupWebGL = () => {
        cancelAnimationFrame(raf);
        motionQuery.removeEventListener('change', onMotionChange);
        ro.disconnect();
        io.disconnect();
        themeObserver.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
        if (gl.canvas.parentElement === el) el.removeChild(gl.canvas);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      };
    };

    const clearPendingMount = () => {
      lazyObserver?.disconnect();
      lazyObserver = null;
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
        idleId = 0;
      }
      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = 0;
      }
    };

    const scheduleMount = () => {
      if (disposed || !desktopQuery.matches || cleanupWebGL) return;
      if (propsRef.current.lazy && typeof IntersectionObserver !== 'undefined') {
        lazyObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              clearPendingMount();
              mountWebGL();
            }
          },
          { rootMargin: '400px' }
        );
        lazyObserver.observe(el);
      } else if (propsRef.current.idle) {
        if (typeof window.requestIdleCallback === 'function') {
          idleId = window.requestIdleCallback(() => mountWebGL(), { timeout: 1200 });
        } else {
          idleTimer = window.setTimeout(mountWebGL, 250);
        }
      } else {
        mountWebGL();
      }
    };

    const onDesktopChange = (e) => {
      if (e.matches) {
        scheduleMount();
      } else {
        clearPendingMount();
        cleanupWebGL?.();
        cleanupWebGL = null;
      }
    };
    desktopQuery.addEventListener('change', onDesktopChange);
    scheduleMount();

    return () => {
      disposed = true;
      desktopQuery.removeEventListener('change', onDesktopChange);
      clearPendingMount();
      cleanupWebGL?.();
      cleanupWebGL = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`${props.className ?? 'absolute inset-0 h-full w-full grayscale'} hero-monochrome-sheen`}
    />
  );
}
