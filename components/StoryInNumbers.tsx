"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { yearsInBusiness } from "@/content/site";

const stats = [
  {
    target: yearsInBusiness(),
    decimals: 0,
    suffix: "",
    grouping: false,
    label: "Years of Experience",
    copy: "Seljan Company has been a manufacturer since 1967. We are locally family owned and continue to grow through the years."
  },
  {
    target: 99.7,
    decimals: 1,
    suffix: "%",
    grouping: false,
    label: "On-Time Delivery Rate",
    copy: "We make sure our customers are completely satisfied and getting their products on time."
  },
  {
    target: 3000,
    decimals: 0,
    suffix: "+",
    grouping: true,
    label: "Plastic & Metal Parts",
    copy: "Seljan has produced more than 3,000 different plastic and metal parts, from small components to large pieces."
  },
  {
    target: 502,
    decimals: 0,
    suffix: "k",
    grouping: false,
    label: "Sq. Ft. Industrial Space",
    copy: "Our facility is capable of handling large projects. We continue to upgrade our machines and expand to produce more.",
    image: {
      src: "/images/story/facility-aerial.webp",
      alt: "Aerial view of the Seljan Company plant in Lake Mills",
      width: 828,
      height: 430
    }
  }
] as const;

function formatCount(value: number, decimals: number, grouping: boolean, suffix: string) {
  const rounded = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  const [whole, fraction] = rounded.split(".");
  const grouped = grouping ? Number(whole).toLocaleString("en-US") : whole;
  return `${grouped}${fraction ? `.${fraction}` : ""}${suffix}`;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export function StoryInNumbers() {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const node = section.current;
    if (!node) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (reduceMotion.current) {
          setProgress(1);
          return;
        }

        const duration = 1600;
        const start = performance.now();

        const tick = (now: number) => {
          const next = Math.min(1, (now - start) / duration);
          setProgress(easeOutCubic(next));
          if (next < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={section} id="numbers" className="band-light numbers-band">
      <div className="wrap">
        <h2>Our Story in Numbers</h2>
        <div className="numbers-grid">
          {stats.map((stat) => {
            const display = formatCount(stat.target * progress, stat.decimals, stat.grouping, stat.suffix);
            const final = formatCount(stat.target, stat.decimals, stat.grouping, stat.suffix);
            const image = "image" in stat ? stat.image : undefined;
            return (
              <article key={stat.label}>
                <p className="numbers-value" aria-label={final}>
                  {display}
                </p>
                <h3>{stat.label}</h3>
                <p className="numbers-copy">{stat.copy}</p>
                {image ? (
                  <div className="numbers-photo">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="(max-width: 700px) calc(50vw - 1.5rem), (max-width: 1100px) 22vw, 16rem"
                    />
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
