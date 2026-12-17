"use client";

import Image from "next/image";
import { useState } from "react";

const steps = [
  {
    title: "Consultation & Design",
    copy: "We review your specs, volumes, and materials, then design for manufacturability in plastics, metals, or both.",
    image: "/images/team-work.webp",
    alt: "Seljan team reviewing a manufacturing project",
    width: 1600,
    height: 1067
  },
  {
    title: "Prototyping",
    copy: "Sample parts let you validate fit, finish, and function before a production run.",
    image: "/images/cnc-machine.webp",
    alt: "CNC equipment used to build prototype parts",
    width: 1600,
    height: 990
  },
  {
    title: "Mass Production",
    copy: "Rotational molding, injection molding, and metal fabrication cells scale with your order — plant hours 24/6.",
    image: "/images/factory-floor.webp",
    alt: "Production running on the Seljan factory floor",
    width: 1600,
    height: 1067
  },
  {
    title: "Logistics & Delivery",
    copy: "Finishing, staging, and shipping leave from our Lake Mills campus so parts arrive ready to use.",
    image: "/images/warehouse.webp",
    alt: "Warehouse staging and shipping at Seljan",
    width: 1600,
    height: 1067
  }
] as const;

export function HowWeWork() {
  const [active, setActive] = useState(0);

  return (
    <section className="process-band" id="how-we-work">
      <div className="wrap">
        <h2>How We Work</h2>
        <div className="process-layout">
          <div className="process-photo">
            {steps.map((step, index) => (
              <Image
                key={step.image}
                className={index === active ? "is-active" : undefined}
                src={step.image}
                alt={step.alt}
                width={step.width}
                height={step.height}
                sizes="(max-width: 900px) calc(100vw - 3rem), 42vw"
              />
            ))}
          </div>
          <ol className="process-steps">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className={index === active ? "is-active" : undefined}
                tabIndex={0}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span>Step {index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
