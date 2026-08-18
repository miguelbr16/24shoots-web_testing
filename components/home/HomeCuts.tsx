"use client";

import Link from "next/link";
import type { HomeCutConfig } from "@/content/home";
import { getHomeCutMedia, homeCuts } from "@/content/home";
import { CutSequenceResponsive } from "@/components/media/CutSequence";
import type { CutItem } from "@/components/media/CutSequence";
import "./home-cuts.css";

function toCutItem(cut: HomeCutConfig): CutItem {
  return {
    id: cut.id,
    ratio: cut.ratio,
    media: getHomeCutMedia(cut),
    label: cut.kind,
  };
}

export function HomeCuts() {
  const cuts = homeCuts.map(toCutItem);

  return (
    <section className="home-cuts" aria-label="Secuencia principal">
      <CutSequenceResponsive
        cuts={cuts}
        mobileFirstCutId="cut-b"
        className="home-cuts__sequence"
      />
      <div className="container home-cuts__links">
        {homeCuts.map((cut) => (
          <Link key={cut.id} href={cut.href} className="home-cuts__link">
            <span className="meta">{cut.kind}</span>
            <span className="home-cuts__link-text">Ver trabajos</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
