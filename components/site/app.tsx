"use client";
import { contentPhoto } from "@/lib/editorial-images";
import { authenticPhoto } from "@/lib/photography";
import { useEffect } from "react";
import dynamic from "next/dynamic";
import { SiteProvider, type SiteData } from "./context";
import { Header, Footer } from "./shell";
import { MobileDock } from "./mobile-dock";
import { SiteMotion } from "./motion";
import { Home } from "./home";
import { ProfileContent } from "./profile-content";
import { GovernanceDetail } from "./governance-pages";
import { governancePages } from "@/lib/governance-pages";
import { MediaOverview } from "./media-pages";
import { ThematicDetail } from "./thematic-pages";
import { thematicPages } from "@/lib/thematic-pages";
import { InitiativeDetail } from "./initiative-pages";
import { initiativePages } from "@/lib/initiative-pages";
import { eventPages } from "@/lib/event-pages";
import { InvolvementPoster, InvolvementGuide } from "./involvement-pages";
import { MissionVision, FoundationPartners, FoundationCredentials, FoundationPolicies } from "./foundation-pages";
import {
  About,
  Governance,
  Work,
  Approach,
  Impact,
  ImpactReports,
  Team,
  Involved,
  Apprenticeship,
  Contact,
  Membership,
  Listings,
  Detail,
  Resources,
  Gallery,
  Utility,
  SearchPage,
  DocumentList,
} from "./pages";
const AuthForm = dynamic(() => import("../forms/auth").then((module) => module.AuthForm));
const DonateForm = dynamic(() => import("../forms/donate").then((module) => module.DonateForm));
const ApplicationForm = dynamic(() => import("../forms/application").then((module) => module.ApplicationForm));
const Account = dynamic(() => import("../forms/account").then((module) => module.Account));
const Store = dynamic(() => import("./store").then((module) => module.Store));
const Downloads = dynamic(() => import("./downloads").then((module) => module.Downloads));
const Admin = dynamic(() => import("../admin/dashboard").then((module) => module.Admin));
const AppointmentPage = dynamic(() => import("../forms/appointment").then((module) => module.AppointmentPage));
import { PageHero, Empty, CTABand, ButtonLink } from "./shared";
export function Site({
  data,
  path = "/",
  query = {},
}: {
  data: SiteData;
  path?: string;
  query?: Record<string, string>;
}) {
  const parts = path.split("/").filter(Boolean),
    page = parts[0] || "home";
  let screen: React.ReactNode;
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
    const listener = (e: KeyboardEvent) => {
      const dialog = document.querySelector('[role="dialog"]');
      if (!dialog) return;
      if (e.key === "Escape") {
        (
          dialog.querySelector('[aria-label^="Close"]') as HTMLButtonElement
        )?.click();
      }
      if (e.key === "Tab") {
        const all = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]',
          ),
        );
        const first = all[0],
          last = all[all.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, []);
  if (page === "admin")
    return (
      <SiteProvider data={data} path={path}>
        <Admin section={parts[1] || "overview"} />
      </SiteProvider>
    );
  // Resolve retired illustration references for public display; preserve saved CMS data.
  data = {
    ...data,
    content: data.content.map((entry) => ({
      ...entry,
      image: entry.image ? authenticPhoto(contentPhoto(entry)) : entry.image,
      data: {
        ...entry.data,
        ...(Array.isArray(entry.data.sections)
          ? {
              sections: entry.data.sections.map((section: any) => ({
                ...section,
                image: section.image
                  ? authenticPhoto(section.image)
                  : section.image,
              })),
            }
          : {}),
      },
    })),
  };
  const detailKind =
    page === "focus-areas"
      ? "program"
      : page === "blog"
        ? "post"
        : page === "careers"
          ? "job"
          : page === "events"
            ? "event"
            : "";
  const item = data.content.find(
    (x) => x.kind === detailKind && x.slug === (parts[1] || query.slug),
  );
  const custom = data.content.find((x) => x.kind === "page" && x.slug === page);
  const governanceTopic = governancePages.find((topic) => topic.id === page);
  const thematicTopic = thematicPages.find((topic) => topic.id === page);
  const initiativeTopic = initiativePages.find((topic) => topic.id === page);
  const eventTopic = eventPages.find((topic) => topic.id === page);
  const partnerAuth = !custom && (page === "partner-login" ||
    (["login", "forgot-password", "reset-password"].includes(page) && query.context === "partner"));
  if (item) screen = <Detail item={item} />;
  else if (custom)
    screen = (
      <>
        <PageHero
          title={custom.title}
          description={custom.summary}
          image={custom.image || undefined}
        />
        <section className="section container narrow prose">
          {custom.body.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
        {(custom.data.sections || [])
          .filter((s: any) => s.visible)
          .map((s: any) => (
            <section key={s.id} className={"section cms-section cms-" + s.type}>
              <div className="container">
                {s.type === "image" && s.image && (
                  <img src={s.image} alt={s.title} loading="lazy" />
                )}
                <div>
                  <h2>{s.title}</h2>
                  {s.body.split("\n\n").map((p: string, i: number) => (
                    <p key={i}>{p}</p>
                  ))}
                  {s.link && (
                    <ButtonLink href={s.link} secondary>
                      {s.linkLabel || "Learn more"}
                    </ButtonLink>
                  )}
                </div>
              </div>
            </section>
          ))}
      </>
    );
  else if (page === "home") screen = <Home />;
  else if (page === "about") screen = <About />;
  else if (page === "mission-vision") screen = <MissionVision />;
  else if (page === "partners") screen = <FoundationPartners />;
  else if (page === "credentials") screen = <FoundationCredentials />;
  else if (page === "policies") screen = <FoundationPolicies />;
  else if (page === "governance") screen = <Governance />;
  else if (page === "media") screen = <MediaOverview />;
  else if (governanceTopic) screen = <GovernanceDetail topic={governanceTopic.id} />;
  else if (thematicTopic) screen = <ThematicDetail topic={thematicTopic.id} />;
  else if (initiativeTopic) screen = <InitiativeDetail topic={initiativeTopic.id} />;
  else if (eventTopic) screen = <Listings key={eventTopic.id} kind="event" eventTopic={eventTopic.id} eventView={eventTopic.view} />;
  else if (page === "our-work" || page === "focus-areas") screen = <Work showThematicNavigation={page === "our-work"} />;
  else if (page === "our-approach") screen = <Approach />;
  else if (page === "our-impact") screen = <Impact />;
  else if (page === "impact-reports") screen = <ImpactReports />;
  else if (page === "our-team") screen = <Team />;
  else if (page === "downloads") screen = <Downloads />;
  else if (page === "membership") screen = <Membership />;
  else if (page === "get-involved") screen = <Involved />;
  else if (page === "appointment") screen = <AppointmentPage />;
  else if (page === "apprenticeship") screen = <Apprenticeship />;
  else if (page === "rfps-and-announcements")
    screen = <Listings kind="post" announcements />;
  else if (
    page === "volunteering-internships" ||
    (page === "internships" && !parts[1])
  )
    screen = <Involved internships />;
  else if (
    page === "become-a-volunteer" ||
    (page === "internships" && parts[1] === "apply")
  )
    screen = (
      <>
        <InvolvementPoster topic={page === "internships" ? "internships" : "become-a-volunteer"} />
        <section className="section container" aria-label={page === "internships" ? "Internship application" : "Volunteer application"}>
          <p className="eyebrow">{page === "internships" ? "INTERNSHIP APPLICATION" : "VOLUNTEER APPLICATION"}</p>
          <ApplicationForm
            key={page}
            kind={page === "internships" ? "internship" : "volunteer"}
          />
        </section>
        {page === "become-a-volunteer" && <ProfileContent page="become-a-volunteer" />}
        <InvolvementGuide topic={page === "internships" ? "internships" : "become-a-volunteer"} />
      </>
    );
  else if (
    [
      "login",
      "partner-login",
      "register",
      "forgot-password",
      "reset-password",
      "verify-email",
    ].includes(page)
  )
    screen = (
      <AuthForm
        key={`${page}-${query.context || "default"}`}
        mode={page === "partner-login" ? "login" : page}
        initialRegistrationType={query.as}
        partnerLogin={partnerAuth}
      />
    );
  else if (page === "user") screen = <Account />;
  else if (page === "donate" || page === "donate-now") screen = <DonateForm />;
  else if (page === "contact" || page === "csr-partnerships")
    screen = <Contact partnership={page === "csr-partnerships"} documentFilename={query.document} />;
  else if (["blog", "careers", "events"].includes(page))
    screen = (
      <Listings
        key={`${page}:${query.view || ""}`}
        kind={detailKind}
        eventView={query.view}
      />
    );
  else if (page === "news") screen = <Listings key="news" kind="post" news />;
  else if (["photos", "gallery", "videos", "films"].includes(page))
    screen = (
      <Gallery
        key={page}
        video={page === "videos" || page === "films"}
        films={page === "films"}
      />
    );
  else if (
    [
      "resources",
      "profile",
      "reports",
      "annual-report",
      "certificates",
      "testimonials",
      "financials",
      "license",
      "policies",
      "tax-exemptions",
      "content",
    ].includes(page)
  )
    screen = <Resources key={`${page}-${query.sourcePage || ""}`} page={page} sourcePage={query.sourcePage} />;
  else if (page === "store" || page === "product")
    screen = <Store slug={query.slug} />;
  else if (page === "search")
    screen = <SearchPage initialQuery={query.q || ""} />;
  else if (page === "document") {
    const doc = data.content.find(
      (x) =>
        x.kind === "document" &&
        (x.data.url === query.file ||
          x.data.url === "https://wbfngo.org" + query.file),
    );
    screen = (
      <>
        <PageHero title={doc?.title || "Document library"} compact />
        <section className="section container">
          {doc ? (
            <DocumentList items={[doc]} />
          ) : (
            <Empty
              title="Choose a published document"
              text="Only approved source documents can be opened here."
              href="/resources/"
              label="Browse resources"
            />
          )}
        </section>
      </>
    );
  } else screen = <Utility page={page} />;
  return (
    <SiteProvider data={data} path={path}>
      <div
        className={
          "glass-site" +
          (page === "user" && !custom ? " is-member" : "") +
          (page === "home" && !custom
            ? " is-home"
            : page === "about" && !custom
              ? " is-about"
              : " is-interior") +
          (page === "our-approach" && !custom ? " is-approach" : "") +
          (page === "our-team" && !custom ? " is-team" : "") +
          (["store", "product"].includes(page) && !custom ? " is-store" : "") +
          ([
            "login",
            "partner-login",
            "register",
            "forgot-password",
            "reset-password",
            "verify-email",
          ].includes(page) && !custom && !partnerAuth
            ? " is-auth"
            : "")
        }
      >
        {!["store", "product", "user"].includes(page) && <Header path={path} />}
        <main id="main-content" key={path + JSON.stringify(query)}>{screen}</main>
        <SiteMotion path={path} />
        {!["store", "product", "user"].includes(page) &&
          !partnerAuth && <Footer />}
        <MobileDock path={path} />
      </div>
    </SiteProvider>
  );
}
