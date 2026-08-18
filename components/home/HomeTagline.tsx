import { site } from "@/content/site";
import "./home-tagline.css";

export function HomeTagline() {
  return (
    <section className="home-tagline section--tight">
      <div className="container">
        <p className="home-tagline__text">{site.homePhrase}</p>
      </div>
    </section>
  );
}
