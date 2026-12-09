import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import Navbar from './components/Navbar';
import PageBackdrop from './components/PageBackdrop';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';
import useScrollAnimations from './hooks/useScrollAnimations';

function App() {
  // Initialize hardware-accelerated scroll reveals, bento spotlight, and scroll progress
  useScrollAnimations();

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
        {/* Architectural rounded outer viewport frame (desktop) */}
      <div className="site-frame-mask" aria-hidden="true">
        <div className="site-frame-cutout" />
      </div>

      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      {/* WebGL ShaderFlow backdrop (with reduced-motion still frame & CSS fallback) */}
      <PageBackdrop />

      {/* Vignette Edge Effect */}
      <div className="fixed inset-0 z-[1] vignette"></div>

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content — Seamless single-page narrative */}
      <main id="main-content" className="relative z-10">
        <Home />
      </main>
        </SmoothScroll>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
