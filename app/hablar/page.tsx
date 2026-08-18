import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Hablar",
};

export default function HablarPage() {
  return (
    <div className="page-stub">
      <h1 className="page-stub__title">{site.cta}</h1>
      <p className="page-stub__meta">Fase 2 · Formulario en preparación</p>
    </div>
  );
}
