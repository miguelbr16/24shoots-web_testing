import Link from "next/link";
import { encargosBridge } from "@/content/site";
import "./home-bridge.css";

export function HomeEncargosBridge() {
  return (
    <section className="home-bridge section--tight" aria-label="Encargos">
      <div className="container">
        <p className="meta home-bridge__label">Encargos</p>
        <div className="home-bridge__items">
          {encargosBridge.map((item, index) => (
            <span key={item} className="home-bridge__group">
              {index > 0 ? <span className="home-bridge__sep" aria-hidden>·</span> : null}
              <Link href="/encargos" className="home-bridge__item">
                {item}
              </Link>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
