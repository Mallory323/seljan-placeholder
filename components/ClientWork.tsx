"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { clientWork } from "@/content/clients";

export function ClientWork() {
  const items = clientWork.items;
  const count = items.length;
  const [active, setActive] = useState(0);
  const featured = items[active] ?? items[0];
  if (!featured) return null;
  const panelId = useId();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  function select(index: number, moveFocus = false) {
    const next = (index + count) % count;
    setActive(next);
    if (moveFocus) tabsRef.current[next]?.focus();
  }

  function onStripKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      select(active + 1, true);
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      select(active - 1, true);
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      select(0, true);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      select(count - 1, true);
    }
  }

  return (
    <section className="clients-band" id="clients" aria-labelledby="clients-heading">
      <div className="wrap clients-layout">
        <header className="clients-head">
          <p className="eyebrow">{clientWork.eyebrow}</p>
          <h2 id="clients-heading">{clientWork.title}</h2>
          <p>{clientWork.lede}</p>
        </header>

        <div className="clients-showroom">
          <div className="clients-feature">
            <div
              className="clients-stage"
              role="tabpanel"
              id={panelId}
              aria-labelledby={`clients-tab-${active}`}
            >
              {items.map((item, index) => (
                <div
                  key={item.name}
                  className={index === active ? "clients-slide is-active" : "clients-slide"}
                  aria-hidden={index !== active}
                >
                  <Image
                    src={item.image}
                    alt={index === active ? item.alt : ""}
                    fill
                    sizes="(max-width: 900px) 100vw, 1280px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ))}
              <p className="clients-index" aria-hidden="true">
                {String(active + 1).padStart(2, "0")}
                <span> / {String(count).padStart(2, "0")}</span>
              </p>
              <div className="clients-stage-nav">
                <button
                  type="button"
                  className="clients-nav"
                  onClick={() => select(active - 1)}
                  aria-label="Previous part"
                >
                  <Chevron direction="prev" />
                </button>
                <button
                  type="button"
                  className="clients-nav"
                  onClick={() => select(active + 1)}
                  aria-label="Next part"
                >
                  <Chevron direction="next" />
                </button>
              </div>
            </div>

            <div className="clients-caption">
              <h3>{featured.name}</h3>
              <p>{featured.copy}</p>
            </div>
          </div>

          <div
            className="clients-strip"
            role="tablist"
            aria-label="Parts we can build"
            onKeyDown={onStripKeyDown}
          >
            {items.map((item, index) => (
              <button
                key={item.name}
                ref={(node) => {
                  tabsRef.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`clients-tab-${index}`}
                aria-selected={index === active}
                aria-controls={panelId}
                tabIndex={index === active ? 0 : -1}
                className={index === active ? "is-active" : undefined}
                onClick={() => select(index)}
              >
                <span className="clients-strip-photo">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="180px"
                    style={{ objectFit: "cover" }}
                  />
                </span>
                <span className="clients-strip-label">{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="clients-foot">
          <Link className="btn btn-primary" href="/contact">
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}

function Chevron({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {direction === "prev" ? (
        <path fill="currentColor" d="M15.5 4.5 8 12l7.5 7.5 1.5-1.5L11 12l6-6z" />
      ) : (
        <path fill="currentColor" d="M8.5 4.5 16 12l-7.5 7.5-1.5-1.5 6-6-6-6z" />
      )}
    </svg>
  );
}
