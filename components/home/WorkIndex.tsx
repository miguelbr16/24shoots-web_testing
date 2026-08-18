import Link from "next/link";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PosterImage } from "@/components/media/PosterImage";
import { getWorkIndexMedia, homeWorkIndex } from "@/content/home";
import "./work-index.css";

export function WorkIndex() {
  return (
    <section className="work-index section" aria-labelledby="work-index-title">
      <div className="container">
        <div className="work-index__header">
          <h2 id="work-index-title" className="work-index__title">
            Trabajos
          </h2>
          <p className="meta work-index__note">Índice curado · placeholders técnicos</p>
        </div>

        <div className="work-index__list">
          {homeWorkIndex.map((item) => {
            const media = getWorkIndexMedia(item);
            const frame = (
              <MediaFrame ratio={item.ratio}>
                <PosterImage poster={media.poster} />
              </MediaFrame>
            );

            return (
              <article
                key={item.id}
                className={`work-index__item work-index__item--${item.layout}`}
                data-ratio={item.ratio}
              >
                <Link href={item.href} className="work-index__media-link">
                  {item.layout === "panel" ? (
                    <div className="panel-slot">{frame}</div>
                  ) : (
                    frame
                  )}
                </Link>
                <div className="plaque">
                  <span className="plaque__kind">{item.kind}</span>
                  <span className="plaque__status">[MEDIA PENDING]</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
