export const site = {
  name: "24SHOOTS",
  tagline: "DOMINA EL IMPACTO",
  homePhrase: "Filmamos lo que no se puede repetir.",
  cta: "Enséñanos lo que hay que filmar",
} as const;

export const navItems = [
  { href: "/trabajos", label: "Trabajos" },
  { href: "/encargos", label: "Encargos" },
  { href: "/24shoots", label: "24SHOOTS" },
] as const;

export const navCta = {
  href: "/hablar",
  label: "Hablar",
} as const;

export const encargosBridge = [
  "Eventos",
  "Contenido",
  "Historias",
  "Celebraciones",
  "Música",
  "Fallas",
] as const;

export type WorkIndexKind =
  | "Evento"
  | "Noche"
  | "Retrato"
  | "Contenido"
  | "Celebración"
  | "Música"
  | "Fiesta"
  | "Documental";
