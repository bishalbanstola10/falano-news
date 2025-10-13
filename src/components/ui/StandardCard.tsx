"use client";

import Link from "next/link";
import Image from "next/image";

type BaseProps = {
  href: string;
  title: string;
  thumbnailUrl: string; // full URL (e.g., ytimg)
  dateLabel?: string; // e.g., "Aug 24, 2025"
  secondaryLabel?: string; // e.g., runtime or category
  description?: string; // short text / first paragraph
  className?: string;
  runtime?: string;
};

export default function StandardCard({
  href,
  title,
  thumbnailUrl,
  dateLabel,
  secondaryLabel,
  description,
  className,
  runtime,
}: BaseProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-lg shadow-md bg-background transition hover:shadow-md ${
        className ?? ""
      }`}
    >
      <Link href={href}>
        {/* Media */}
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            src={thumbnailUrl}
            alt=""
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            priority={false}
          />
        </div>

        {/* Body */}
        <div className="space-y-2 p-4">
          <h3 className="line-clamp-2 text-base font-semibold leading-snug">
            <p className="text-lg hover:underline">{title}</p>
          </h3>
          <div className="flex flex-columnn gap-2">
            {(dateLabel || secondaryLabel) && (
              <p className="text-xs text-muted-foreground">
                {dateLabel}
                {dateLabel && secondaryLabel && " · "}
                {secondaryLabel}
              </p>
            )}
            {runtime && (
              <p className="text-xs text-muted-foreground"> {runtime} मिनेट</p>
            )}
          </div>

          {description && (
            <p className="line-clamp-3 text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}
