import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './ProductShowcaseCarousel.css';

export interface ShowcaseSlide {
  src: string;
  alt: string;
  caption?: string;
}

export interface ShowcaseHeader {
  badge: string;
  title: string;
  subtitle: string;
}

export interface ProductShowcaseCarouselProps {
  slides: ShowcaseSlide[];
  accent: 'pacs' | 'pohua';
  header?: ShowcaseHeader;
}

const AUTO_ADVANCE_MS = 5500;

/**
 * Interactive 3D Exterior Zoetrope Showcase Carousel.
 * Mounts screenshots around the outside of a rotating 3D cylinder facing outward,
 * spinning continuously along the shortest path with backface culling and no scrollbars.
 */
const ProductShowcaseCarousel = ({ slides, accent, header }: ProductShowcaseCarouselProps) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [stageWidth, setStageWidth] = useState(1200);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const count = slides.length;
  const currentSlide = count > 0 ? ((stepIndex % count) + count) % count : 0;

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const updateWidth = () => {
      const w = stageEl.clientWidth;
      if (w > 0) setStageWidth(w);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(stageEl);
    return () => observer.disconnect();
  }, []);

  const getCircularDelta = (idx: number): number => {
    if (count === 0) return 0;
    let delta = idx - currentSlide;
    const half = count / 2;
    if (delta > half) delta -= count;
    if (delta < -half) delta += count;
    return delta;
  };

  const goTo = (targetIdx: number) => {
    if (count === 0) return;
    const normalized = ((targetIdx % count) + count) % count;
    const delta = getCircularDelta(normalized);
    if (delta !== 0) {
      setStepIndex((prev) => prev + delta);
    }
  };

  const goPrev = () => {
    if (count === 0) return;
    setStepIndex((prev) => prev - 1);
  };

  const goNext = () => {
    if (count === 0) return;
    setStepIndex((prev) => prev + 1);
  };

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => prev + 1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [stepIndex, isPaused, count]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(false);
    if (touchStartX.current === null || touchStartY.current === null || e.changedTouches.length === 0) {
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const angleStep = count > 0 ? 360 / count : 0;
  const panelWidth =
    stageWidth < 640
      ? Math.min(stageWidth * 0.8, 340)
      : Math.min(stageWidth * 0.52, 680);
  const radius =
    count > 2
      ? Math.round((panelWidth / (2 * Math.tan(Math.PI / count))) * 1.14)
      : 420;

  const activeCaption = slides[currentSlide]?.caption;

  return (
    <section
      className={`product-showcase-section showcase-accent-${accent}`}
      aria-roledescription="carousel"
      aria-label={header?.title || 'Product Showcase'}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {header && (
        <div className="showcase-header">
          <span className="pohua-badge">{header.badge}</span>
          <h2 className="section-title pohua-gradient-text">{header.title}</h2>
          <p className="section-subtitle">{header.subtitle}</p>
        </div>
      )}

      <div
        ref={stageRef}
        className="showcase-stage"
        style={{ '--panel-width': `${panelWidth}px` } as React.CSSProperties}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="showcase-zoetrope-drum"
          style={{
            transform: `translateZ(-${radius}px) rotateY(${-stepIndex * angleStep}deg)`,
          }}
        >
          {slides.map((slide, idx) => {
            const delta = getCircularDelta(idx);
            const absDelta = Math.abs(delta);
            let stateClass = 'is-back';
            if (absDelta === 0) stateClass = 'is-front';
            else if (absDelta === 1) stateClass = 'is-near';
            else if (absDelta === 2) stateClass = 'is-far';

            const isClickablePeek = absDelta === 1;

            return (
              <div
                key={idx}
                className={`showcase-slide ${stateClass}`}
                style={{
                  transform: `translate3d(-50%, -50%, 0) rotateY(${idx * angleStep}deg) translateZ(${radius}px)`,
                }}
                onClick={isClickablePeek ? () => goTo(idx) : undefined}
                role={isClickablePeek ? 'button' : undefined}
                tabIndex={isClickablePeek ? 0 : -1}
                aria-label={isClickablePeek ? `View ${slide.alt}` : undefined}
                aria-hidden={absDelta > 2}
                onKeyDown={
                  isClickablePeek
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          goTo(idx);
                        }
                      }
                    : undefined
                }
              >
                <div className="showcase-slide-frame">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="showcase-slide-img"
                    draggable={false}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="showcase-edge-fade showcase-edge-fade-left" aria-hidden="true" />
        <div className="showcase-edge-fade showcase-edge-fade-right" aria-hidden="true" />
      </div>

      {activeCaption && (
        <p className="showcase-active-caption" key={currentSlide}>
          {activeCaption}
        </p>
      )}

      <div className="showcase-controls">
        <div className="showcase-control-bar">
          <button
            type="button"
            className="showcase-nav-btn"
            onClick={goPrev}
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="showcase-progress-bars" role="tablist" aria-label="Slide selector">
            {slides.map((_, idx) => {
              const isActive = idx === currentSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`showcase-bar-btn ${isActive ? 'active' : ''}`}
                  onClick={() => goTo(idx)}
                >
                  <span className="showcase-bar-track">
                    {isActive && (
                      <span
                        key={`${currentSlide}-${isPaused ? 'paused' : 'play'}`}
                        className={`showcase-bar-fill ${isPaused ? 'is-paused' : ''}`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="showcase-nav-btn"
            onClick={goNext}
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcaseCarousel;
