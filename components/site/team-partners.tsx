"use client";

const partners = [
  ["indrive", "inDrive"],
  ["medanta", "Medanta"],
  ["ministry-of-skill", "Ministry of Skill Development and Entrepreneurship"],
  ["nsdc", "National Skill Development Corporation"],
  ["sector-council", "Skill Council for Green Jobs"],
  ["skill-india", "Skill India"],
] as const;

export function TeamPartners() {
  return (
    <section className="team-partners" aria-labelledby="team-partners-title">
      <div className="people-width team-partners-heading">
        <h2 id="team-partners-title">Our CSR &amp; Government Partners</h2>
        <p>Trusted by leading organizations across India</p>
      </div>
      <div className="team-partners-window">
        <div className="team-partners-track">
          {[false, true].map((duplicate) => (
            <ul
              className="team-partners-group"
              key={String(duplicate)}
              aria-label={duplicate ? undefined : "CSR and government partners"}
              aria-hidden={duplicate ? true : undefined}
            >
              {partners.map(([slug, name]) => (
                <li key={slug}>
                  <img
                    src={`/partners/team-carousel/${slug}.png`}
                    alt={duplicate ? "" : name}
                    width={240}
                    height={200}
                    loading="lazy"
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
