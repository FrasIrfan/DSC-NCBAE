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
const RING_CIRCUMFERENCE = 2 * Math.PI * 16;

function preloadImage(url, onReady) {
  if (!url) return;
  const img = new Image();
  img.decoding = 'async';
  img.onload = () => onReady?.(url);
  img.onerror = () => onReady?.(url);
  // Encode spaces so mobile browsers fetch reliably
  img.src = encodeURI(url);
}

export default function HeroCarousel() {
  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const currentSlideRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const autoplayIdRef = useRef(null);
  const touchStartXRef = useRef(0);
  const isPausedRef = useRef(false);
  const readyRef = useRef(new Set());

  const [dotIndex, setDotIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  // Triggers re-render when newly preloaded slides become ready
  const [readyVersion, setReadyVersion] = useState(0);

  const slideCount = HERO_IMAGES.length;
  const slides = slideCount > 1 ? [...HERO_IMAGES, HERO_IMAGES[0]] : HERO_IMAGES;

  const markReady = useCallback((url) => {
    if (readyRef.current.has(url)) return;
    readyRef.current.add(url);
    setReadyVersion((v) => v + 1);
  }, []);

  const ensureLoaded = useCallback((url) => {
    if (!url || readyRef.current.has(url)) return;
    preloadImage(url, markReady);
  }, [markReady]);

  // Keep current / previous / next slides warm (not the full gallery)
  const warmNearby = useCallback((index) => {
    if (slideCount <= 0) return;
    const safe = ((index % slideCount) + slideCount) % slideCount;
    ensureLoaded(HERO_IMAGES[safe]);
    ensureLoaded(HERO_IMAGES[(safe + 1) % slideCount]);
    ensureLoaded(HERO_IMAGES[(safe - 1 + slideCount) % slideCount]);
  }, [ensureLoaded, slideCount]);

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
    warmNearby(0);
  }, [moveTo, warmNearby]);

  const goToSlide = useCallback((index) => {
    if (isAnimatingRef.current || index < 0 || index >= slideCount) return;

    warmNearby(index);
    isAnimatingRef.current = true;
    currentSlideRef.current = index;
    moveTo(index, true);
    setDotIndex(index);
  }, [moveTo, slideCount, warmNearby]);

  const nextSlide = useCallback(() => {
    if (isAnimatingRef.current || slideCount <= 1) return;

    isAnimatingRef.current = true;

    if (currentSlideRef.current < slideCount - 1) {
      const next = currentSlideRef.current + 1;
      warmNearby(next);
      currentSlideRef.current = next;
      moveTo(next, true);
      setDotIndex(next);
    } else {
      // Advance onto cloned first slide — ensure first is ready
      warmNearby(0);
      currentSlideRef.current = slideCount;
      moveTo(slideCount, true);
      setDotIndex(0);
    }

    if (!isPausedRef.current && autoplayIdRef.current) {
      setProgressKey((key) => key + 1);
      setIsTimerRunning(true);
    }
  }, [moveTo, slideCount, warmNearby]);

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

  // First paint: only warm slide 0 + 1
  useEffect(() => {
    warmNearby(0);
  }, [warmNearby]);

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

  // readyVersion read so slides re-render when images finish loading
  void readyVersion;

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
          {slides.map((imgUrl, index) => {
            const isReady = readyRef.current.has(imgUrl);
            return (
              <div
                key={`${imgUrl}-${index}`}
                className={`hero-slide${isReady ? ' is-ready' : ''}`}
                style={isReady ? { backgroundImage: `url("${encodeURI(imgUrl)}")` } : undefined}
                aria-hidden={index === slides.length - 1 && slideCount > 1 ? true : undefined}
              />
            );
          })}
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
