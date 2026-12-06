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
      <div className="site-frame site-frame--top" aria-hidden="true" />
      <div className="site-frame site-frame--left" aria-hidden="true" />
      <div className="site-frame site-frame--right" aria-hidden="true" />
      <svg className="site-corner site-corner--top-left" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z" fill="currentColor" />
      </svg>
      <svg className="site-corner site-corner--top-right" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z" fill="currentColor" />
      </svg>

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
