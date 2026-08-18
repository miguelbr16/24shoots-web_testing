import type { MediaRatio } from "@/types/media";
import type { WorkIndexKind } from "@/content/site";
import { createPlaceholderMedia } from "@/lib/placeholders/media";

export type HomeCutId = "cut-a" | "cut-b" | "cut-c";

export type HomeCutConfig = {
  id: HomeCutId;
  ratio: MediaRatio;
  layout: "wide" | "panel";
  kind: WorkIndexKind;
  href: string;
};

export const homeCuts: HomeCutConfig[] = [
  {
    id: "cut-a",
    ratio: "16:9",
    layout: "wide",
    kind: "Evento",
    href: "/trabajos",
  },
  {
    id: "cut-b",
    ratio: "9:16",
    layout: "panel",
    kind: "Noche",
    href: "/trabajos",
  },
  {
    id: "cut-c",
    ratio: "16:9",
    layout: "wide",
    kind: "Retrato",
    href: "/trabajos",
  },
];

export type HomeWorkIndexItem = {
  id: string;
  ratio: MediaRatio;
  layout: "wide" | "panel";
  kind: WorkIndexKind;
  href: string;
};

export const homeWorkIndex: HomeWorkIndexItem[] = [
  { id: "idx-01", ratio: "16:9", layout: "wide", kind: "Evento", href: "/trabajos" },
  { id: "idx-02", ratio: "9:16", layout: "panel", kind: "Noche", href: "/trabajos" },
  { id: "idx-03", ratio: "16:9", layout: "wide", kind: "Contenido", href: "/trabajos" },
  { id: "idx-04", ratio: "9:16", layout: "panel", kind: "Celebración", href: "/trabajos" },
  { id: "idx-05", ratio: "16:9", layout: "wide", kind: "Documental", href: "/trabajos" },
  { id: "idx-06", ratio: "4:5", layout: "panel", kind: "Música", href: "/trabajos" },
  { id: "idx-07", ratio: "16:9", layout: "wide", kind: "Fiesta", href: "/trabajos" },
  { id: "idx-08", ratio: "9:16", layout: "panel", kind: "Contenido", href: "/trabajos" },
];

export function getHomeCutMedia(cut: HomeCutConfig) {
  return createPlaceholderMedia(cut.ratio);
}

export function getWorkIndexMedia(item: HomeWorkIndexItem) {
  return createPlaceholderMedia(item.ratio);
}
