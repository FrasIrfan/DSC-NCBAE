import { useCallback, useEffect, useRef, useState } from 'react';

const HERO_IMAGES = [
  '/assets/images/hero/hero.webp',
  '/assets/images/hero/carousal 1.webp',
  '/assets/images/hero/carousal 2.webp',
  '/assets/images/hero/carousal 3.webp',
  '/assets/images/hero/carousal 4.webp',
  '/assets/images/hero/carousal 5.webp',
  '/assets/images/hero/carousal 6.webp',
  '/assets/images/hero/carousal 7.webp',
  '/assets/images/hero/carousal 8.webp',
  '/assets/images/hero/carousal 9.webp',
  '/assets/images/hero/carousal 10.webp',
  '/assets/images/hero/carousal 12.webp',
  '/assets/images/hero/carousal 14.webp',
];

const INTERVAL_MS = 2500;
// Circumference of progress ring (2πr where r = 16)
const RING_CIRCUMFERENCE = 2 * Math.PI * 16;

export default function HeroCarousel() {
  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const currentSlideRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const autoplayIdRef = useRef(null);
  const touchStartXRef = useRef(0);
  const isPausedRef = useRef(false);

  const [dotIndex, setDotIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  // Remounts the ring so the fill animation restarts each slide cycle
  const [progressKey, setProgressKey] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const slideCount = HERO_IMAGES.length;
  const slides = slideCount > 1 ? [...HERO_IMAGES, HERO_IMAGES[0]] : HERO_IMAGES;

  const moveTo = useCallback((index, animate = true) => {
    const slider = sliderRef.current;
    const track = trackRef.current;
    if (!slider || !track) return;

    const offset = slider.clientWidth * index;
    track.style.transition = animate ? 'transform 0.65s ease-in-out' : 'none';
    track.style.transform = `translateX(-${offset}px)`;

    if (!animate) {
      void track.offsetHeight;
    }
  }, []);

  const layoutSlides = useCallback(() => {
    const slider = sliderRef.current;
    const track = trackRef.current;
    if (!slider || !track) return;

    const width = slider.clientWidth;
    track.querySelectorAll('.hero-slide').forEach((slide) => {
      slide.style.width = `${width}px`;
    });

    moveTo(currentSlideRef.current, false);
  }, [moveTo]);

  const finishLoopReset = useCallback(() => {
    currentSlideRef.current = 0;
    moveTo(0, false);
    setDotIndex(0);
    isAnimatingRef.current = false;
  }, [moveTo]);

  const goToSlide = useCallback((index) => {
    if (isAnimatingRef.current || index < 0 || index >= slideCount) return;

    isAnimatingRef.current = true;
    currentSlideRef.current = index;
    moveTo(index, true);
    setDotIndex(index);
  }, [moveTo, slideCount]);

  const nextSlide = useCallback(() => {
    if (isAnimatingRef.current || slideCount <= 1) return;

    isAnimatingRef.current = true;

    if (currentSlideRef.current < slideCount - 1) {
      const next = currentSlideRef.current + 1;
      currentSlideRef.current = next;
      moveTo(next, true);
      setDotIndex(next);
    } else {
      currentSlideRef.current = slideCount;
      moveTo(slideCount, true);
      setDotIndex(0);
    }

    // Restart countdown ring for the next slide (interval keeps running)
    if (!isPausedRef.current && autoplayIdRef.current) {
      setProgressKey((key) => key + 1);
      setIsTimerRunning(true);
    }
  }, [moveTo, slideCount]);

  const prevSlide = useCallback(() => {
    if (isAnimatingRef.current || currentSlideRef.current <= 0) return;
    goToSlide(currentSlideRef.current - 1);
  }, [goToSlide]);

  const stopAutoplay = useCallback(() => {
    if (autoplayIdRef.current) {
      clearInterval(autoplayIdRef.current);
      autoplayIdRef.current = null;
    }
    setIsTimerRunning(false);
  }, []);

  const startAutoplay = useCallback(() => {
    stopAutoplay();
    if (slideCount > 1 && !isPausedRef.current) {
      autoplayIdRef.current = setInterval(nextSlide, INTERVAL_MS);
      setIsTimerRunning(true);
      // Fresh ring fill for this slide's countdown
      setProgressKey((key) => key + 1);
    }
  }, [nextSlide, slideCount, stopAutoplay]);

  const resetAutoplay = useCallback(() => {
    stopAutoplay();
    startAutoplay();
  }, [startAutoplay, stopAutoplay]);

  const togglePlayPause = useCallback(() => {
    const newPaused = !isPausedRef.current;
    isPausedRef.current = newPaused;
    setIsPaused(newPaused);

    if (newPaused) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  }, [startAutoplay, stopAutoplay]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onTrackTransitionEnd = (event) => {
      if (event.propertyName !== 'transform' || event.target !== track) return;

      if (currentSlideRef.current === slideCount) {
        finishLoopReset();
      } else {
        isAnimatingRef.current = false;
      }
    };

    track.addEventListener('transitionend', onTrackTransitionEnd);
    layoutSlides();
    startAutoplay();

    window.addEventListener('resize', layoutSlides);

    return () => {
      track.removeEventListener('transitionend', onTrackTransitionEnd);
      window.removeEventListener('resize', layoutSlides);
      stopAutoplay();
    };
  }, [finishLoopReset, layoutSlides, slideCount, startAutoplay, stopAutoplay]);

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0].clientX;
    stopAutoplay();
  };

  const handleTouchEnd = (event) => {
    const swipeDistance = event.changedTouches[0].clientX - touchStartXRef.current;

    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }

    startAutoplay();
  };

  return (
    <div className="hero-carousel">
      <section
        className="hero-slider max-lg:h-[50vh] max-lg:min-h-[280px] max-lg:rounded-2xl relative"
        id="hero-slider"
        ref={sliderRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="hero-slider-track" ref={trackRef}>
          {slides.map((imgUrl, index) => (
            <div
              key={`${imgUrl}-${index}`}
              className="hero-slide"
              style={{ backgroundImage: `url('${imgUrl}')` }}
              aria-hidden={index === slides.length - 1 && slideCount > 1 ? true : undefined}
            />
          ))}
        </div>
        <div className="hero-dots" id="hero-dots" aria-label="Carousel pagination">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`hero-dot${dotIndex === index ? ' active' : ''}`}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => {
                goToSlide(index);
                resetAutoplay();
              }}
            />
          ))}
        </div>

        {/* Play/Pause + countdown ring */}
        <div
          className="hero-play-control"
          style={{ '--hero-interval': `${INTERVAL_MS}ms` }}
        >
          <svg
            className="hero-play-control__ring"
            viewBox="0 0 36 36"
            aria-hidden="true"
          >
            <circle
              className="hero-play-control__ring-track"
              cx="18"
              cy="18"
              r="16"
            />
            <circle
              key={progressKey}
              className={`hero-play-control__ring-progress is-running${!isTimerRunning ? ' is-paused' : ''}`}
              cx="18"
              cy="18"
              r="16"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
            />
          </svg>
          <button
            type="button"
            onClick={togglePlayPause}
            className="hero-play-control__btn"
            aria-label={isPaused ? 'Play carousel' : 'Pause carousel'}
          >
            {isPaused ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
              </svg>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
