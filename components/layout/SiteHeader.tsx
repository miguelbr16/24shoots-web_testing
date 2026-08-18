"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navCta, navItems } from "@/content/site";
import "./site-header.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <Link href="/" className="site-header__logo" aria-label="24SHOOTS — Inicio">
          <img src="/brand/logo-compact.svg" alt="" width={140} height={24} />
        </Link>

        <nav className="site-header__nav site-header__nav--desktop" aria-label="Principal">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`site-header__link${pathname.startsWith(item.href) ? " is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link
            href="/trabajos"
            className={`site-header__link site-header__link--mobile-only${pathname.startsWith("/trabajos") ? " is-active" : ""}`}
          >
            Trabajos
          </Link>
          <Link href={navCta.href} className="site-header__cta btn btn--primary">
            {navCta.label}
          </Link>
          <button
            type="button"
            className="site-header__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            Menú
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`site-header__drawer${menuOpen ? " is-open" : ""}`}
        hidden={!menuOpen}
      >
        <nav className="site-header__drawer-nav" aria-label="Menú móvil">
          {navItems.filter((item) => item.href !== "/trabajos").map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`site-header__drawer-link${pathname.startsWith(item.href) ? " is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
