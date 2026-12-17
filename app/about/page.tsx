import Image from "next/image";
import Link from "next/link";

import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about Seljan Company Inc. — family-owned metals and plastics manufacturing in Lake Mills, Wisconsin since 1967.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <main id="main">
      <header className="page-hero">
        <div className="wrap reveal">
          <p className="eyebrow">Our story</p>
          <h1>About Seljan</h1>
          <p className="lede">
            A family-owned manufacturer rooted in tool &amp; die — expanded into
            plastics, robotics, and full-scale metal fabrication in Lake Mills,
            Wisconsin.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap about-grid">
          <div className="reveal">
            <p className="eyebrow">Since 1967</p>
            <h2>Built in Lake Mills. Grown on trust.</h2>
            <p style={{ color: "var(--gray)", margin: "1rem 0 1.25rem" }}>
              Seljan Company began dealing exclusively in metal manufacturing.
              Through the 1980s and 1990s that work expanded into plastics —
              first with rotational molding, then injection and blow molding —
              so metals and plastics could run from one campus.
            </p>
            <p style={{ color: "var(--gray)", marginBottom: "1.25rem" }}>
              Today we manufacture over 1,000 different plastic parts and 400+
              metal part numbers from our campus at {site.contact.street} — the
              expansive former SPX/APV facility known locally as &quot;Big Blue.&quot;
            </p>
            <div className="timeline">
              <div className="timeline-item">
                <h3>1967</h3>
                <p>Company founded as a tool &amp; die and metals shop in Lake Mills.</p>
              </div>
              <div className="timeline-item">
                <h3>1980s–90s</h3>
                <p>
                  Design-driven manufacturing with AutoCAD &amp; SolidWorks;
                  metals work grows alongside new plastics capacity.
                </p>
              </div>
              <div className="timeline-item">
                <h3>Plastics expansion</h3>
                <p>
                  First rotational molding machine installed; division grows to
                  injection and blow molding.
                </p>
              </div>
              <div className="timeline-item">
                <h3>Today</h3>
                <p>
                  Unified metals and plastics campus with robotics, powder coat,
                  graphics, and plant capacity 24/6.
                </p>
              </div>
            </div>
          </div>
          <div className="reveal reveal-delay-1">
            <Image
              src="/images/seljan-building.webp"
              alt="Exterior of the Seljan Company manufacturing facility"
              width={3426}
              height={1248}
              sizes="(max-width: 900px) calc(100vw - 3rem), 50vw"
            />
          </div>
        </div>

        <div className="wrap">
          <div className="stat-row reveal">
            <div className="stat">
              <strong>1967</strong>
              <span>Founded</span>
            </div>
            <div className="stat">
              <strong>1,000+</strong>
              <span>Plastic parts</span>
            </div>
            <div className="stat">
              <strong>400+</strong>
              <span>Metal part #s</span>
            </div>
            <div className="stat">
              <strong>24/6</strong>
              <span>Plant hours</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Family owned</p>
            <h2>Lake Mills through and through</h2>
            <p>
              Seljan has been locally family owned since 1967. We are not a
              branch of a larger corporation — ownership still sits in Lake
              Mills, and the people making the calls live with the work.
            </p>
            <p>
              Most of our management team is from this town. That independence
              lets us think in decades instead of quarters: we stay with
              customers, invest in the plant, and treat every part as something
              we will still be proud of years from now. Our colors are blue and
              yellow — the same spirit that shows up in how we build parts and
              support local work.
            </p>
          </div>
          <div className="media-mosaic">
            <figure className="reveal">
              <Image
                src="/images/facility-07.webp"
                alt="Roto-molding department at Seljan"
                width={1600}
                height={900}
                sizes="(max-width: 700px) calc(100vw - 3rem), (max-width: 1000px) 46vw, 31vw"
              />
              <figcaption>Plastics floor</figcaption>
            </figure>
            <figure className="reveal reveal-delay-1">
              <Image
                src="/images/metals-04.webp"
                alt="Tool and die department"
                width={1600}
                height={900}
                sizes="(max-width: 700px) calc(100vw - 3rem), (max-width: 1000px) 46vw, 31vw"
              />
              <figcaption>Tool &amp; die</figcaption>
            </figure>
            <figure className="reveal reveal-delay-2">
              <Image
                src="/images/team-work.webp"
                alt="Manufacturing team members"
                width={1600}
                height={1067}
                sizes="(max-width: 700px) calc(100vw - 3rem), (max-width: 1000px) 46vw, 31vw"
              />
              <figcaption>Ownership mindset</figcaption>
            </figure>
            <figure className="reveal">
              <Image
                src="/images/process-12.webp"
                alt="Additional manufacturing processes"
                width={1600}
                height={900}
                sizes="(max-width: 700px) calc(100vw - 3rem), (max-width: 1000px) 46vw, 31vw"
              />
              <figcaption>Full process chain</figcaption>
            </figure>
            <figure className="reveal reveal-delay-1">
              <Image
                src="/images/warehouse.webp"
                alt="Warehouse capacity"
                width={1600}
                height={1067}
                sizes="(max-width: 700px) calc(100vw - 3rem), (max-width: 1000px) 46vw, 31vw"
              />
              <figcaption>Space to stage &amp; ship</figcaption>
            </figure>
            <figure className="reveal reveal-delay-2">
              <Image
                src="/images/factory-floor.webp"
                alt="Active manufacturing floor"
                width={1600}
                height={1067}
                sizes="(max-width: 700px) calc(100vw - 3rem), (max-width: 1000px) 46vw, 31vw"
              />
              <figcaption>Production at scale</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap reveal">
          <div>
            <p className="eyebrow">Partner with us</p>
            <h2>See the plant. Start a project.</h2>
          </div>
          <div className="cta-row" style={{ marginTop: 0 }}>
            <Link className="btn btn-primary" href="/contact">
              Get in touch
            </Link>
            <Link className="btn btn-ghost" href="/products">
              View our products
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
