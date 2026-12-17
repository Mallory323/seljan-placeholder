"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";

export type ProductSlide = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ProductSlideshowProps = {
  slides: ReadonlyArray<ProductSlide>;
  label: string;
  priority?: boolean;
};

const PX_PER_SEC = 42;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ProductSlideshow({
  slides,
  label,
  priority = false
}: ProductSlideshowProps) {
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const labelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const inViewRef = useRef(false);
  const holdingRef = useRef(false);
  const resumeAtRef = useRef(0);
  const carryRef = useRef(0);
  const count = slides.length;

  pausedRef.current = paused;
  inViewRef.current = inView;

  const wrapScroll = useCallback((track: HTMLDivElement, next: number) => {
    const clone = track.querySelectorAll<HTMLElement>(".product-slideshow-item")[count];
    const loopAt = clone?.offsetLeft ?? track.scrollWidth / 2;
    if (loopAt <= 0) {
      track.scrollLeft = Math.max(0, next);
      return;
    }
    let left = next;
    while (left >= loopAt) left -= loopAt;
    while (left < 0) left += loopAt;
    track.scrollLeft = left;
  }, [count]);

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;
      const item = track.querySelector<HTMLElement>(".product-slideshow-item");
      if (!item) return;

      const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
      const step = item.getBoundingClientRect().width + gap;
      resumeAtRef.current = performance.now() + 1600;
      wrapScroll(track, track.scrollLeft + direction * step);
    },
    [wrapScroll]
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (count < 2) return;
    if (prefersReducedMotion()) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const track = trackRef.current;
      const canMove =
        Boolean(track) &&
        inViewRef.current &&
        !pausedRef.current &&
        !holdingRef.current &&
        now >= resumeAtRef.current;

      if (track && canMove) {
        carryRef.current += (PX_PER_SEC * dt) / 1000;
        if (carryRef.current >= 0.5) {
          const pixels = carryRef.current;
          carryRef.current = 0;
          wrapScroll(track, track.scrollLeft + pixels);
        }
      } else {
        carryRef.current = 0;
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [count, wrapScroll]);

  if (count === 0) return null;

  const copies = count > 1 ? [0, 1] : [0];

  return (
    <div
      ref={rootRef}
      className="product-slideshow"
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollByCard(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollByCard(1);
        }
      }}
    >
      <p id={labelId} className="visually-hidden">
        {label} product photos
      </p>
      <div
        ref={trackRef}
        className="product-slideshow-track"
        tabIndex={0}
        onPointerDown={() => {
          holdingRef.current = true;
        }}
        onPointerUp={() => {
          holdingRef.current = false;
          resumeAtRef.current = performance.now() + 1200;
        }}
        onPointerCancel={() => {
          holdingRef.current = false;
        }}
      >
        {copies.flatMap((copy) =>
          slides.map((slide, slideIndex) => (
            <figure
              key={`${copy}-${slide.src}`}
              className="product-slideshow-item"
              aria-hidden={copy === 1 ? true : undefined}
            >
              <Image
                src={slide.src}
                alt={copy === 1 ? "" : slide.alt}
                fill
                sizes="(max-width: 700px) 55vw, 26rem"
                style={{ objectFit: "cover" }}
                priority={priority && copy === 0 && slideIndex < 3}
              />
            </figure>
          ))
        )}
      </div>
      {count > 1 ? (
        <>
          <button
            type="button"
            className="product-slideshow-nav is-prev"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous photos"
          >
            ‹
          </button>
          <button
            type="button"
            className="product-slideshow-nav is-next"
            onClick={() => scrollByCard(1)}
            aria-label="Next photos"
          >
            ›
          </button>
        </>
      ) : null}
    </div>
  );
}
