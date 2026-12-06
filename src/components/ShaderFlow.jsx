import { lazy, Suspense, useSyncExternalStore } from 'react';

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
  const baseClass = `${props.className ?? 'absolute inset-0 h-full w-full grayscale'} hero-monochrome-sheen`;

  if (!isDesktop) {
    return <div aria-hidden="true" className={baseClass} />;
  }

  return (
    <Suspense fallback={<div aria-hidden="true" className={baseClass} />}>
      <ShaderFlowCanvas {...props} />
    </Suspense>
  );
}
