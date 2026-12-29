"use client";

import partners from "@/lib/partner-logos.json";

export function TeamPartners() {
  return (
    <section className="team-partners" aria-labelledby="team-partners-title">
      <div className="people-width team-partners-heading">
        <h2 id="team-partners-title">Our CSR &amp; Government Partners</h2>
        <p>Trusted by leading organizations across India</p>
      </div>
      <div className="team-partners-window" tabIndex={0} aria-label="Partner logos. Focus or hover to pause scrolling.">
        <div className="team-partners-track" style={{ animationDuration: `${partners.length * 5}s` }}>
          {[false, true].map((duplicate) => (
            <ul
              className="team-partners-group"
              key={String(duplicate)}
              aria-label={duplicate ? undefined : "CSR and government partners"}
              aria-hidden={duplicate ? true : undefined}
            >
              {partners.map((partner) => (
                <li key={partner.src}>
                  <img
                    src={partner.src}
                    alt={duplicate ? "" : partner.name}
                    width={partner.width}
                    height={partner.height}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
