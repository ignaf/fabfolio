export interface Project {
  id: string
  title: string
  category: string
  year: string
  description: string
  longDescription: string
  heroImage: string
  images: {
    src: string
    alt: string
    type: 'final' | 'process' | 'sketch' | 'material'
  }[]
  roles: string[]
  materials: string[]
}

export const projects: Project[] = [
  {
    id: "obsidian-collection",
    title: "OBSIDIAN",
    category: "COLLECTION",
    year: "2024",
    description: "Sculptural leather pieces inspired by volcanic glass formations",
    longDescription: "A collection exploring the raw, violent beauty of volcanic obsidian. Each piece is hand-constructed using techniques that mimic the natural fracturing patterns of volcanic glass — sharp angles, reflective surfaces, and deep blacks that seem to absorb light itself. The collection challenges conventional garment construction, creating wearable sculptures that transform the human silhouette into something geological and ancient.",
    heroImage: "/images/projects/obsidian-hero.jpg",
    images: [
      { src: "/images/projects/obsidian-hero.jpg", alt: "Obsidian main look", type: "final" },
      { src: "/images/projects/obsidian-sketch.jpg", alt: "Initial concept sketches", type: "sketch" },
      { src: "/images/projects/obsidian-material.jpg", alt: "Material exploration", type: "material" },
      { src: "/images/projects/obsidian-process.jpg", alt: "Construction process", type: "process" },
    ],
    roles: ["Concept Development", "Garment Design", "Pattern Making", "Construction", "Styling Direction"],
    materials: ["Treated leather", "Lacquered surfaces", "Metal hardware", "Structured interfacing"],
  },
  {
    id: "rust-editorial",
    title: "RUST",
    category: "EDITORIAL",
    year: "2024",
    description: "Oxidized metallic textures and decayed industrial aesthetics",
    longDescription: "An editorial series examining the beauty in decay and deterioration. Working with oxidized metals, aged textiles, and deliberately distressed materials, RUST creates garments that appear to be emerging from — or returning to — the earth. The collection explores themes of entropy, transformation, and the passage of time through fashion.",
    heroImage: "/images/projects/rust-hero.jpg",
    images: [
      { src: "/images/projects/rust-hero.jpg", alt: "Rust editorial main", type: "final" },
      { src: "/images/projects/rust-sketch.jpg", alt: "Concept development", type: "sketch" },
      { src: "/images/projects/rust-material.jpg", alt: "Oxidized materials", type: "material" },
      { src: "/images/projects/rust-process.jpg", alt: "Dyeing process", type: "process" },
    ],
    roles: ["Concept Development", "Textile Treatment", "Garment Design", "Styling", "Art Direction"],
    materials: ["Oxidized copper fabric", "Treated cotton", "Rust-dyed silk", "Aged hardware"],
  },
  {
    id: "fragment-series",
    title: "FRAGMENT",
    category: "SERIES",
    year: "2023",
    description: "Deconstructed garments exploring absence and presence",
    longDescription: "FRAGMENT is an ongoing exploration of negative space in fashion. By deliberately removing, cutting away, and exposing the inner workings of garments, this series questions what is essential to clothing and what is merely ornament. Raw edges, exposed seams, and missing panels create a dialogue between the body and the garment.",
    heroImage: "/images/projects/fragment-hero.jpg",
    images: [
      { src: "/images/projects/fragment-hero.jpg", alt: "Fragment main piece", type: "final" },
      { src: "/images/projects/fragment-sketch.jpg", alt: "Deconstruction studies", type: "sketch" },
      { src: "/images/projects/fragment-material.jpg", alt: "Textile selection", type: "material" },
      { src: "/images/projects/fragment-process.jpg", alt: "Cutting process", type: "process" },
    ],
    roles: ["Concept Development", "Deconstruction", "Reconstruction", "Styling"],
    materials: ["Vintage garments", "Raw cotton", "Exposed canvas", "Unfinished edges"],
  },
  {
    id: "void-capsule",
    title: "VOID",
    category: "CAPSULE",
    year: "2023",
    description: "Minimalist black forms exploring absence of color",
    longDescription: "VOID strips fashion to its most essential elements — form, silhouette, and movement. Working exclusively in blacks and near-blacks, this capsule collection uses the absence of color to heighten awareness of texture, drape, and construction. Each piece is designed to disappear and reveal simultaneously.",
    heroImage: "/images/projects/void-hero.jpg",
    images: [
      { src: "/images/projects/void-hero.jpg", alt: "Void capsule hero", type: "final" },
    ],
    roles: ["Design", "Construction", "Styling"],
    materials: ["Matte wool", "Silk charmeuse", "Cotton twill"],
  },
  {
    id: "mesh-installation",
    title: "MESH",
    category: "INSTALLATION",
    year: "2023",
    description: "Woven metal and textile architectural garments",
    longDescription: "MESH blurs the line between fashion and architecture. Large-scale woven structures create garments that exist as much as spatial interventions as wearable pieces. Combining chainmail techniques with contemporary textile manipulation, each piece transforms the wearer into a mobile installation.",
    heroImage: "/images/projects/mesh-hero.jpg",
    images: [
      { src: "/images/projects/mesh-hero.jpg", alt: "Mesh installation", type: "final" },
    ],
    roles: ["Concept", "Metal Work", "Weaving", "Installation Design"],
    materials: ["Aluminum mesh", "Steel wire", "Technical fabric"],
  },
]

export function getProjectById(id: string): Project | undefined {
  return projects.find(project => project.id === id)
}
