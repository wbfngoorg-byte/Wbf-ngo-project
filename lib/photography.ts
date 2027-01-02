// Documentary photographs already supplied for this project. Crops remove
// surrounding report text, never alter the people or activities pictured.
export const programPhotos: Record<
  string,
  { src: string; alt: string; crop?: string; width?: number; height?: number }
> = {
  "education-skill": {
    src: "/images/foundation/education-art-activity.jpeg",
    alt: "Students attending a classroom training session",
  },
  "skills-upskilling": {
    src: "/images/foundation/computer-training.png",
    alt: "Participants practising computer skills in a training classroom",
  },
  "women-empowerment": {
    src: "/images/foundation/women-empowerment-group.jpg",
    alt: "Women gathered together holding colourful cards at a community activity",
  },
  "disaster-response-humanitarian-relief": {
    src: "/images/profile-2025/covid-response.webp",
    alt: "Documentary photographs of WBF humanitarian support during COVID-19",
  },
  entrepreneurship: {
    src: "/images/foundation/entrepreneurship-community.jpg",
    alt: "Community members gathered beside a display of handcrafted products",
  },
  "health-hygiene": {
    src: "/images/foundation/health-camp-2023.jpg",
    alt: "Healthcare professionals and community members at the Health Mela 2023 camp",
  },
  "legal-aid-human-rights": {
    src: "/images/profile-2025/self-defence.webp",
    alt: "Community representatives and police officers at a Police Public Coordination Meeting",
  },
  environment: {
    src: "/images/foundation/environment-community.jpg",
    alt: "Community members gathered outdoors among trees in a park",
  },
  sports: {
    src: "/images/focus/IMG_5870-3-1024x768.jpeg",
    alt: "A coach speaking with participants at a sports session",
  },
  "art-culture-heritage": {
    src: "/images/foundation/art-culture-community.jpg",
    alt: "Community members and volunteers gathered for a session in a classroom",
  },
  "sustainable-development-goals": {
    src: "/images/focus/from-local-to.jpeg",
    alt: "Community outreach with women and families",
  },
};

const retiredArtwork: Record<string, string> = {
  "community-banner.png": "/images/hero.jpg",
  "community-learning-banner.png": "/images/education.jpg",
  "community-learning-banner-v2.png": "/images/education.jpg",
  "community-classroom.png": "/images/education.jpg",
  "focus-reference.png": "/images/education.jpg",
  "approach-reference.png": "/images/volunteering.jpg",
  "stories-events-reference.png": "/images/community.jpg",
  "involvement-reference.png": "/images/volunteering.jpg",
  "our-story-reference.png": "/images/community.jpg",
  "about-purpose-reference.png": "/images/women-skill-training.jpeg",
  "about-journey-reference.png": "/images/community.jpg",
  "profile-community.png": "/images/women-skill-training.jpeg",
  "profile-reference.png": "/images/volunteering.jpg",
  "womens-graduation.png": "/images/women-skill-training.jpeg",
};

export function authenticPhoto(
  src?: string,
  fallback = "/images/community.jpg",
) {
  if (!src) return fallback;
  const filename = src.split("?")[0].split("/").pop() || "";
  return retiredArtwork[filename] || src;
}
