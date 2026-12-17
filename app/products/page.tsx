import Image from "next/image";
import Link from "next/link";

import { ProductSlideshow } from "@/components/ProductSlideshow";
import { divisions } from "@/content/divisions";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Our Brands",
  description:
    "Seljan product divisions — C3 Custom Coolers, Kolorcans, Mach 2 Tires, and F.H. Noble. Each line is designed and manufactured in Lake Mills, Wisconsin.",
  path: "/products"
});

export default function ProductsPage() {
  return (
    <main id="main">
      <header className="page-hero products-hero">
        <div className="wrap reveal">
          <p className="eyebrow">Divisions</p>
          <h1>Our Brands</h1>
          <p className="lede">
            Beyond contract manufacturing, Seljan builds four branded product
            lines — each with its own customers, catalog, and story, all tooled
            and run in Lake Mills.
          </p>
          <nav className="division-jump" aria-label="Product divisions">
            {divisions.map((division) => (
              <a key={division.slug} href={`#${division.slug}`}>
                {division.name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {divisions.map((division, index) => (
        <section
          key={division.slug}
          className={index % 2 === 1 ? "division-section division-flip" : "division-section"}
          id={division.slug}
          aria-labelledby={`${division.slug}-heading`}
        >
          <div className="wrap">
            <article className="service-feature">
              <div className="service-feature-copy">
                <p className="eyebrow">{division.eyebrow}</p>
                <h2 id={`${division.slug}-heading`}>
                  <span className="division-name">{division.name}</span>
                </h2>
                <p>{division.lede}</p>
              </div>
              <div className="service-feature-visual">
                <Image
                  src={division.image.src}
                  alt={division.image.alt}
                  width={division.image.width}
                  height={division.image.height}
                  sizes="(max-width: 900px) calc(100vw - 3rem), 36vw"
                  priority={index === 0}
                />
              </div>
            </article>

            <div className="division-body">
              <p className="division-story">{division.story}</p>

              <div className="division-split">
                <div>
                  <h3>{division.productsHeading}</h3>
                  <ul className="division-products">
                    {division.products.map((product) => (
                      <li key={product.title}>
                        <h4>{product.title}</h4>
                        <p>{product.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <aside>
                  <h3>At a glance</h3>
                  <ul className="division-facts">
                    {division.facts.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                </aside>
              </div>

              <div className="cta-row">
                <a
                  className="btn btn-primary"
                  href={division.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {division.websiteLabel}
                </a>
              </div>
            </div>
          </div>
          <ProductSlideshow
            slides={division.slides}
            label={division.name}
            priority={index === 0}
          />
        </section>
      ))}

      <section className="cta-band">
        <div className="wrap reveal">
          <div>
            <p className="eyebrow">Manufacturing partner</p>
            <h2>Need custom parts instead?</h2>
          </div>
          <div className="cta-row" style={{ marginTop: 0 }}>
            <Link className="btn btn-primary" href="/contact">
              Contact sales
            </Link>
            <Link className="btn btn-ghost" href="/about">
              About Seljan
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
