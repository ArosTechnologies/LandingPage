import { useEffect, useRef } from 'react';
import HeroAscii from './HeroAscii';
import './Hero.css';

const Hero = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sy = window.scrollY;

          if (bgRef.current) {
            bgRef.current.style.transform = `translateY(${sy * 0.25}px)`;
            bgRef.current.style.opacity = `${Math.max(1 - sy / 700, 0)}`;
          }
          if (containerRef.current) {
            containerRef.current.style.transform = `translateY(${sy * 0.08}px)`;
            containerRef.current.style.opacity = `${Math.max(1 - sy / 450, 0)}`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="hero section" aria-label="AROS">
      <div
        ref={bgRef}
        className="hero-background"
      >
        <div className="hero-grid"></div>
      </div>

      <div
        ref={containerRef}
        className="container hero-container"
      >
        <div className="hero-content">
          <h1 className="sr-only">AROS</h1>
          <HeroAscii />
        </div>
      </div>
    </section>
  );
};

export default Hero;
