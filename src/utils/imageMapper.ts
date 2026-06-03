// Centralized mapping for content -> local image URLs (real photos only, no SVGs)
export const imageMap: Record<string, string> = {
  // Hero & Default
  hero: new URL("../assets/images/anniversary_hero.jpeg", import.meta.url).href,
  default: new URL("../assets/images/anniversary_hero.jpeg", import.meta.url).href,

  // Key moments
  wedding: new URL("../assets/images/Wedding.jpeg", import.meta.url).href,
  family: new URL("../assets/images/Family.jpg", import.meta.url).href,
  babyshower: new URL("../assets/images/Babyshower.jpeg", import.meta.url).href,
  journey_jammu: new URL("../assets/images/Journey_Jammu1.jpeg", import.meta.url).href,

  // Individual family portraits (NEW)
  father: new URL("../assets/images/Father.jpeg", import.meta.url).href,
  mother: new URL("../assets/images/Mother.jpg", import.meta.url).href,
  rutuja: new URL("../assets/images/Rutuja.jpg", import.meta.url).href,
  sanika: new URL("../assets/images/Sanika.jpg", import.meta.url).href,

  // Group family photos (NEW)
  family_photo: new URL("../assets/images/Family_Photo.jpg", import.meta.url).href,    // 4 at wedding celebration
  family_photo2: new URL("../assets/images/Family_Photo2.jpg", import.meta.url).href,  // 4 seated at home
  whole_family: new URL("../assets/images/WholeFamily.jpg", import.meta.url).href,     // large gathering ~30-40
  jivhala: new URL("../assets/images/Jivhala.jpg", import.meta.url).href,              // 9 members indoor

  // Couple photos (md series) — each tells a different story
  couple_home: new URL("../assets/images/md9.jpeg", import.meta.url).href,        // couple standing at home by window
  couple_daily: new URL("../assets/images/md1.jpeg", import.meta.url).href,       // couple at home seated together
  celebration_papa: new URL("../assets/images/md3.jpeg", import.meta.url).href,   // birthday with PAPA cake
  couple_garden: new URL("../assets/images/md12.jpeg", import.meta.url).href,     // couple sitting outdoors in garden
  couple_mountains: new URL("../assets/images/md17.jpeg", import.meta.url).href,  // vintage couple in Jammu mountains
  couple_river: new URL("../assets/images/md18.jpeg", import.meta.url).href,      // couple by rocky riverbed (2016)
  couple_flower: new URL("../assets/images/md23.jpeg", import.meta.url).href,     // woman giving flower to man
  couple_portrait1: new URL("../assets/images/md24.jpeg", import.meta.url).href,  // formal portrait, man seated woman standing
  couple_portrait2: new URL("../assets/images/md26.jpeg", import.meta.url).href,  // couple standing formal pink saree
};

export function getImageForContent(key: string) {
  if (!key) return imageMap.default;
  return imageMap[key] || imageMap.default;
}

// Export a complete list of all real photo images (no SVGs)
export const allImages: string[] = [
  new URL("../assets/images/anniversary_hero.jpeg", import.meta.url).href,
  new URL("../assets/images/Wedding.jpeg", import.meta.url).href,
  new URL("../assets/images/Family.jpg", import.meta.url).href,
  new URL("../assets/images/Babyshower.jpeg", import.meta.url).href,
  new URL("../assets/images/Journey_Jammu1.jpeg", import.meta.url).href,
  new URL("../assets/images/Father.jpeg", import.meta.url).href,
  new URL("../assets/images/Mother.jpg", import.meta.url).href,
  new URL("../assets/images/Rutuja.jpg", import.meta.url).href,
  new URL("../assets/images/Sanika.jpg", import.meta.url).href,
  new URL("../assets/images/Family_Photo.jpg", import.meta.url).href,
  new URL("../assets/images/Family_Photo2.jpg", import.meta.url).href,
  new URL("../assets/images/WholeFamily.jpg", import.meta.url).href,
  new URL("../assets/images/Jivhala.jpg", import.meta.url).href,
  new URL("../assets/images/md1.jpeg", import.meta.url).href,
  new URL("../assets/images/md3.jpeg", import.meta.url).href,
  new URL("../assets/images/md9.jpeg", import.meta.url).href,
  new URL("../assets/images/md12.jpeg", import.meta.url).href,
  new URL("../assets/images/md17.jpeg", import.meta.url).href,
  new URL("../assets/images/md18.jpeg", import.meta.url).href,
  new URL("../assets/images/md23.jpeg", import.meta.url).href,
  new URL("../assets/images/md24.jpeg", import.meta.url).href,
  new URL("../assets/images/md26.jpeg", import.meta.url).href,
];

export function getAllImages() {
  return allImages.slice();
}
