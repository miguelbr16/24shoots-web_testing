import Link from "next/link";
import { site, navCta } from "@/content/site";

export function HomeCta() {
  return (
    <section className="home-cta section" aria-label="Contacto">
      <div className="container home-cta__inner">
        <Link href={navCta.href} className="home-cta__button btn btn--primary">
          {site.cta}
        </Link>
      </div>
    </section>
  );
}
