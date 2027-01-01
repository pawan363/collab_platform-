import type { ReactNode } from "react";

export interface HeroProps {
  eyebrow?: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  onCtaClick?: () => void;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  onSecondaryCtaClick?: () => void;
  imageSrc?: string;
  imageAlt?: string;
  previewSlot?: ReactNode;
}

export function Hero({
  eyebrow = "SHARED DOCUMENT WORKSPACE",
  headline,
  subheadline,
  ctaLabel,
  onCtaClick,
  ctaHref,
  secondaryCtaLabel,
  onSecondaryCtaClick,
  imageSrc,
  imageAlt = "Workspace preview",
  previewSlot,
}: HeroProps) {
  const hasMedia = Boolean(imageSrc || previewSlot);

  return (
    <section className="w-full border-b border-neutral-200 bg-white py-14 sm:py-20">
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 ${
          hasMedia
            ? "grid items-center gap-10 lg:grid-cols-2"
            : "max-w-3xl text-left"
        }`}
      >
        <div className="space-y-5">
          {eyebrow && (
            <p className="inline-block rounded-full bg-[#FCE883]/60 px-3 py-1 text-xs font-semibold tracking-widest text-neutral-900 uppercase">
              {eyebrow}
            </p>
          )}

          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            {headline}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            {subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {ctaHref ? (
              <a
                href={ctaHref}
                className="inline-flex items-center justify-center rounded-md bg-[#069494] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#057a7a]"
              >
                {ctaLabel}
              </a>
            ) : (
              <button
                type="button"
                onClick={onCtaClick}
                className="inline-flex items-center justify-center rounded-md bg-[#069494] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#057a7a]"
              >
                {ctaLabel}
              </button>
            )}

            {secondaryCtaLabel && (
              <button
                type="button"
                onClick={onSecondaryCtaClick}
                className="inline-flex items-center justify-center rounded-md border border-[#FF8243] bg-white px-5 py-2.5 text-sm font-medium text-[#FF8243] transition-colors hover:bg-[#FF8243]/10"
              >
                {secondaryCtaLabel}
              </button>
            )}
          </div>
        </div>

        {hasMedia && (
          <div className="rounded-lg border border-[#FFC0CB] bg-[#FFC0CB]/15 p-4">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={imageAlt}
                className="h-auto w-full rounded border border-neutral-200 object-cover"
              />
            ) : (
              previewSlot
            )}
          </div>
        )}
      </div>
    </section>
  );
}
