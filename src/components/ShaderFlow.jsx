import { lazy, Suspense, useEffect, useState, useSyncExternalStore } from 'react';

const ShaderFlowCanvas = lazy(() => import('./ShaderFlowCanvas'));
const DESKTOP_QUERY = '(min-width: 768px)';

function subscribeDesktop(callback) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getDesktopSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(DESKTOP_QUERY).matches;
}

export default function ShaderFlow(props) {
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, () => false);
  const [canLoadCanvas, setCanLoadCanvas] = useState(false);
  const baseClass = `${props.className ?? 'absolute inset-0 h-full w-full grayscale'} hero-monochrome-sheen`;

  useEffect(() => {
    if (!isDesktop) return undefined;

    let idleId = 0;
    let timeoutId = 0;
    const loadCanvas = () => setCanLoadCanvas(true);

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(loadCanvas, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(loadCanvas, 500);
    }

    return () => {
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [isDesktop]);

  if (!isDesktop) {
    return <div aria-hidden="true" className={baseClass} />;
  }

  if (!canLoadCanvas) {
    return <div aria-hidden="true" className={baseClass} />;
  }

  return (
    <Suspense fallback={<div aria-hidden="true" className={baseClass} />}>
      <ShaderFlowCanvas {...props} />
    </Suspense>
  );
}
