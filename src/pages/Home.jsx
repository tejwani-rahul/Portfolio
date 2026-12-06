import { lazy, Suspense } from 'react';
import Hero from '../components/Hero';
import ProjectsSection from '../components/ProjectsSection';

const Experience = lazy(() => import('../components/Experience'));
const About = lazy(() => import('../components/About'));
const Contact = lazy(() => import('../components/Contact'));

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <Suspense fallback={<section id="experience" aria-hidden="true" className="py-16 md:py-24" />}>
        <Experience />
      </Suspense>
      <Suspense fallback={<section id="about" aria-hidden="true" className="py-16 md:py-24" />}>
        <About />
      </Suspense>
      <Suspense fallback={<section id="contact" aria-hidden="true" className="mt-12 sm:mt-20 pb-12 sm:pb-16" />}>
        <Contact />
      </Suspense>
    </>
  );
}
