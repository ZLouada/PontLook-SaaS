import React from 'react';
import ResourceImage from './ResourceImage';

interface BlogHeroArchProps {
  imageUrl?: string | null;
  imageAlt?: string;
  readTime?: string;
  authorName?: string;
  isAr?: boolean;
}

/** Full-width landscape cover used at the top of blog articles. */
export function BlogHeroArch({
  imageUrl,
  imageAlt = 'PontLook Research',
}: BlogHeroArchProps) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1221] via-[#172544] to-[#FF5500]/70 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.5)] sm:rounded-3xl"
      role="img"
      aria-label={imageAlt}
    >
      <div className="relative aspect-[16/9] max-h-[560px] min-h-[220px] w-full sm:aspect-[16/8] lg:aspect-[16/7]">
        {imageUrl ? (
          <ResourceImage
            src={imageUrl}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1160px) 92vw, 1160px"
            className="object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <div className="grid grid-cols-3 gap-3 rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm sm:gap-4 sm:p-9">
              {Array.from({ length: 9 }).map((_, index) => (
                <span
                  key={index}
                  className="h-4 w-4 rounded-full bg-[#FF5500] sm:h-6 sm:w-6"
                />
              ))}
            </div>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020617]/45 via-transparent to-[#020617]/10" />
      </div>
    </div>
  );
}

export default BlogHeroArch;
