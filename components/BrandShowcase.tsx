import Image from "next/image";

import { brands } from "@/content/brands";

export function BrandShowcase() {
  return (
    <section className="brands-band" id="brands" aria-labelledby="brands-heading">
      <div className="wrap brands-layout">
        <header className="brands-head">
          <p className="eyebrow">Made in Lake Mills</p>
          <h2 id="brands-heading">Our Brands</h2>
          <p>
            Four product lines molded, finished, and shipped from one campus —
            built to last in the field, on the job, and outdoors.
          </p>
        </header>
        <div className="brands-grid">
          {brands.map((brand) => (
            <a
              key={brand.name}
              className="brand-tile"
              href={brand.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="brand-tile-photo">
                <Image
                  src={brand.image}
                  alt={brand.alt}
                  width={1600}
                  height={900}
                  sizes="(max-width: 700px) calc(100vw - 3rem), 40vw"
                />
              </div>
              <div className="brand-tile-copy">
                <h3>{brand.name}</h3>
                <p>{brand.copy}</p>
                <span className="brand-tile-cta">Learn more</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
