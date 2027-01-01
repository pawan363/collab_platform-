import type { ReactNode } from "react";

export interface CardAction {
  label: string;
  onClick?: () => void;
  href?: string;
}

export interface CardProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  eyebrow?: string;
  action?: CardAction | ReactNode;
}

function isCardAction(action: CardAction | ReactNode): action is CardAction {
  return (
    typeof action === "object" &&
    action !== null &&
    "label" in action &&
    typeof (action as CardAction).label === "string"
  );
}

export function Card({
  title,
  description,
  image,
  imageAlt,
  eyebrow,
  action,
}: CardProps) {
  return (
    <article className="flex flex-col justify-between rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-[#FF8243]">
      <div className="space-y-3">
        {image && (
          <div className="overflow-hidden rounded border border-neutral-200 bg-neutral-50">
            <img
              src={image}
              alt={imageAlt ?? title}
              className="h-40 w-full object-cover"
            />
          </div>
        )}

        {eyebrow && (
          <p className="inline-block rounded bg-[#FF8243]/15 px-2 py-0.5 text-xs font-semibold tracking-wider text-[#FF8243] uppercase">
            {eyebrow}
          </p>
        )}

        <h3 className="text-base font-semibold text-neutral-900">{title}</h3>

        <p className="text-sm leading-relaxed text-neutral-600">
          {description}
        </p>
      </div>

      {action && (
        <div className="mt-5 pt-3 border-t border-neutral-100">
          {isCardAction(action) ? (
            action.href ? (
              <a
                href={action.href}
                className="inline-flex items-center rounded border border-[#069494] bg-white px-3 py-1.5 text-xs font-medium text-[#069494] transition-colors hover:bg-[#069494] hover:text-white"
              >
                {action.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={action.onClick}
                className="inline-flex items-center rounded border border-[#069494] bg-white px-3 py-1.5 text-xs font-medium text-[#069494] transition-colors hover:bg-[#069494] hover:text-white"
              >
                {action.label}
              </button>
            )
          ) : (
            action
          )}
        </div>
      )}
    </article>
  );
}
