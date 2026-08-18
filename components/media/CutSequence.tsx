"use client";

import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/media/hooks/usePrefersReducedMotion";
import type { MediaRatio } from "@/types/media";
import { ActiveVideoProvider } from "./ActiveVideoProvider";
import { MediaFrame } from "./MediaFrame";
import { VideoPlayer } from "./VideoPlayer";
import type { ResolvedMediaAsset } from "@/types/media";

export type CutItem = {
  id: string;
  ratio: MediaRatio;
  media: ResolvedMediaAsset;
  label?: string;
};

type CutSequenceProps = {
  cuts: CutItem[];
  mobileFirstCutId?: string;
  className?: string;
  footer?: ReactNode;
};

function orderCuts(cuts: CutItem[], mobileFirstCutId?: string, mobile = false) {
  if (!mobile || !mobileFirstCutId) {
    return cuts;
  }

  const index = cuts.findIndex((cut) => cut.id === mobileFirstCutId);
  if (index <= 0) {
    return cuts;
  }

  const reordered = [...cuts];
  const [first] = reordered.splice(index, 1);
  reordered.unshift(first);
  return reordered;
}

function CutSequenceInner({
  cuts,
  mobileFirstCutId,
  className = "",
  footer,
  idPrefix = "",
  reorderForMobile = false,
}: CutSequenceProps & { idPrefix?: string; reorderForMobile?: boolean }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const orderedCuts = orderCuts(cuts, mobileFirstCutId, reorderForMobile);

  return (
    <section className={`cut-sequence ${className}`.trim()} aria-label="Secuencia de cortes">
      {orderedCuts.map((cut, index) => {
        const cutId = `${idPrefix}${cut.id}`;
        return (
        <article key={cutId} className="cut-sequence__cut" data-cut-index={index} data-ratio={cut.ratio}>
          {cut.label ? <p className="cut-sequence__label">{cut.label}</p> : null}
          {cut.media.preview && !prefersReducedMotion ? (
            <VideoPlayer
              id={cutId}
              ratio={cut.ratio}
              poster={cut.media.poster}
              source={cut.media.preview}
              autoPlayInView={index === 0}
              loop
            />
          ) : (
            <MediaFrame ratio={cut.ratio}>
              <img
                src={cut.media.poster.resolvedSrc}
                alt={cut.media.poster.alt ?? ""}
                width={cut.media.poster.width}
                height={cut.media.poster.height}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className="cut-sequence__poster"
              />
            </MediaFrame>
          )}
        </article>
        );
      })}
      {footer ? <div className="cut-sequence__footer">{footer}</div> : null}
    </section>
  );
}

export function CutSequence(props: CutSequenceProps) {
  return (
    <ActiveVideoProvider>
      <CutSequenceInner {...props} />
    </ActiveVideoProvider>
  );
}

export function CutSequenceResponsive({
  cuts,
  mobileFirstCutId,
  className = "",
  footer,
}: CutSequenceProps) {
  return (
    <ActiveVideoProvider>
      <div className="cut-sequence-responsive">
        <div className="cut-sequence-responsive__desktop">
          <CutSequenceInner
            cuts={cuts}
            className={className}
            footer={footer}
            idPrefix="desktop-"
          />
        </div>
        <div className="cut-sequence-responsive__mobile">
          <CutSequenceInner
            cuts={cuts}
            mobileFirstCutId={mobileFirstCutId}
            className={className}
            footer={footer}
            idPrefix="mobile-"
            reorderForMobile
          />
        </div>
      </div>
    </ActiveVideoProvider>
  );
}
