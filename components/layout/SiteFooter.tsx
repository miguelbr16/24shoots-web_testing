import Link from "next/link";
import { navCta } from "@/content/site";
import "./site-footer.css";

export function SiteFooter() {
  return (
    <footer className="site-footer section--tight">
      <div className="container site-footer__inner">
        <img
          src="/brand/logo-full.svg"
          alt="24SHOOTS — DOMINA EL IMPACTO"
          width={200}
          height={48}
          loading="lazy"
        />
        <Link href={navCta.href} className="site-footer__cta btn btn--ghost">
          {navCta.label}
        </Link>
      </div>
    </footer>
  );
}
