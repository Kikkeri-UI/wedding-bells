export const brandColors = [
  { name: "Blush", token: "blush", hex: "#F4C9D2", role: "Primary" },
  { name: "Blush deep", token: "blush-deep", hex: "#E7A8B6", role: "Accent wash" },
  { name: "Petal", token: "petal", hex: "#FBEFF1", role: "Soft panels" },
  { name: "Ivory", token: "ivory", hex: "#FBF6F2", role: "Page paper" },
  { name: "Cream", token: "cream", hex: "#F3E6DF", role: "Muted surface" },
  { name: "Rosewood", token: "rosewood", hex: "#8D4458", role: "Text accent" },
  { name: "Sage", token: "sage", hex: "#7D947C", role: "Drawings only" },
  { name: "Ink", token: "ink", hex: "#3A2A30", role: "Body text" },
  { name: "Dust", token: "dust", hex: "#8A7078", role: "Labels" },
] as const;

export const typeRoles = [
  {
    name: "Cormorant Garamond",
    role: "Names, dates, display",
    sample: "Aria & Julian",
    className: "font-serif text-5xl font-medium leading-none",
  },
  {
    name: "Great Vibes",
    role: "One short script line",
    sample: "together",
    className: "font-script text-5xl text-rosewood",
  },
  {
    name: "Outfit",
    role: "Navigation and labels",
    sample: "GALLERY",
    className: "font-sans text-sm tracking-[0.18em] uppercase text-dust",
  },
] as const;
