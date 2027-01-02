import images from "./editorial-images.json";
import type { Entry } from "./content";

export const editorialImages = images;
export type EditorialImageKey = keyof typeof images;

const bySource = new Map(Object.values(images).map((image) => [image.src, image]));

const originalStockAlts: Record<string, string> = {
  "/images/education.jpg": "Students attending a classroom training session",
  "/images/women.jpg": "A woman outdoors — illustrative photograph",
  "/images/health.jpg": "A healthcare professional holding a stethoscope — illustrative photograph",
  "/images/environment.jpg": "Forested hills in mist — illustrative photograph",
};
export function editorialAlt(src: string) {
  return bySource.get(src)?.alt || originalStockAlts[src];
}

// Responsive variants share one composition; they are not separate gallery photos.
export function editorialImageProps(src: string, sizes = "(max-width: 700px) 100vw, 50vw") {
  if (!bySource.has(src) || !src.startsWith("/images/editorial/") || !src.endsWith(".webp")) return {};
  return {
    srcSet: `${src.replace(/\.webp$/, "-640.webp")} 640w, ${src} 1440w`,
    sizes,
    decoding: "async" as const,
  };
}

// Only replace the original generic placeholders. Uploaded/documentary images
// and any subsequent editor-selected image must keep priority.
const genericPhotos = new Set([
  "/images/community.jpg", "/images/education.jpg", "/images/women.jpg",
  "/images/health.jpg", "/images/environment.jpg", "/images/hero.jpg",
]);
export function isGenericPhoto(src: string) {
  return genericPhotos.has(src);
}

const entryImages: Record<string, EditorialImageKey> = {
  "volunteer-orientation": "volunteer-orientation",
  "menstrual-health-hygiene-awareness-workshop-sanitary-napkin-distribution-1784633808": "menstrual-care",
  "project-her-livelihood-generation-workshop": "livelihood-workshop",
  "health-hygiene-program": "hand-hygiene",
  "ministry-of-micro-small-and-medium-enterprises-awareness-session": "enterprise-session",
  "internship-orientation": "intern-orientation",
  "orientation-meet": "orientation-meeting",
  "crochet-products-making-workshop-1790936789": "crochet-colours",
  "crochet-products-making-workshop-1790941929": "crochet-circle",
  "health-hygiene-awareness-camp": "health-awareness",
  "tree-plantation-eco-drive": "tree-planting",
  "foundation-s-day-2026": "foundation-day",
  "school-development-program": "school-materials",
  "fellowship-program-for-women": "fellowship-learning",
  "sustainability-forum": "sustainability-forum",
  "menstrual-health-hygiene-awareness-workshop-sanitary-napkin-distribution": "menstrual-awareness",
  "world-mental-health-day-carnival-of-well-being": "well-being",
  "empowering-rural-communities-through-literacy": "literacy-story",
  "announcing-2026-womens-skill-graduation": "graduation-story",
  "clean-india-drive-tree-plantation": "clean-community",
  "program-associate-community-learning": "education-career",
  "partnerships-and-operations-lead": "partnership-career",
  "digital-communications-associate": "communications-career",
};
const programmeBanners: Record<string, EditorialImageKey> = {
  "skills-upskilling": "programme-skills",
  "women-empowerment": "programme-women",
  "health-hygiene": "programme-health",
  environment: "programme-environment",
  entrepreneurship: "programme-enterprise",
  "art-culture-heritage": "programme-art",
  "legal-aid-human-rights": "programme-legal",
  sports: "programme-sports",
  "disaster-response-humanitarian-relief": "programme-relief",
  "sustainable-development-goals": "programme-sustainability",
};
export function contentPhoto(entry: Pick<Entry, "kind" | "slug" | "image">) {
  if (entry.kind === "program" && entry.slug === "skills-upskilling" &&
    ["/images/focus/youth-education.jpeg", "/images/editorial/programme-skills.webp"].includes(entry.image)) {
    return images["programme-skills"].src;
  }
  if (entry.kind === "program" && entry.slug === "women-empowerment" &&
    entry.image === "/images/women-skill-training.jpeg") {
    return images["programme-women"].src;
  }
  if (entry.kind === "program" && entry.slug === "entrepreneurship" &&
    ["/images/women-skill-training.jpeg", "/images/profile-2025/women-enterprise.webp", "/images/editorial/programme-enterprise.webp"].includes(entry.image)) {
    return images["programme-enterprise"].src;
  }
  if (entry.kind === "program" && entry.slug === "health-hygiene" &&
    entry.image === "/images/focus/community-healthcare.jpeg") {
    return images["programme-health"].src;
  }
  if (entry.kind === "program" && entry.slug === "art-culture-heritage" &&
    ["/images/focus/ways4.jpg", "/images/focus/youth-education.jpeg", "/images/editorial/programme-art.webp"].includes(entry.image)) {
    return images["programme-art"].src;
  }
  if (entry.kind === "program" && entry.slug === "environment" &&
    entry.image === "/images/profile-2025/tree-plantation.webp") {
    return images["programme-environment"].src;
  }
  if (entry.kind === "program" && entry.slug === "sports" &&
    ["/images/focus/youth-education.jpeg", "/images/editorial/programme-sports.webp"].includes(entry.image)) {
    return images["programme-sports"].src;
  }
  if (entry.kind === "program" && entry.slug === "legal-aid-human-rights" &&
    ["/images/profile-2025/legal-awareness.webp", "/images/editorial/programme-legal.webp"].includes(entry.image)) {
    return images["programme-legal"].src;
  }
  if (!genericPhotos.has(entry.image)) return entry.image;
  if (entry.kind === "program") {
    const key = programmeBanners[entry.slug];
    return key ? images[key].src : entry.image;
  }
  if (!["event", "post", "job"].includes(entry.kind)) return entry.image;
  const key = entryImages[entry.slug];
  return key ? images[key].src : entry.image;
}
