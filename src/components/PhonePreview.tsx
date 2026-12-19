import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import { PREVIEW_IMAGES, PreviewImageItem } from '../config';

interface ImageCardProps {
  item: PreviewImageItem;
  onOpen: () => void;
  roundedClass: string;
  className?: string;
}

const ImageCard: React.FC<ImageCardProps> = ({
  item,
  onOpen,
  roundedClass,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Perbesar gambar ${item.id}`}
      className={`group liquid-glass block w-full overflow-hidden border border-white p-1 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 ${roundedClass} ${className}`}
    >
      <div
        className={`relative w-full overflow-hidden bg-slate-100 ${item.aspectClass} ${
          item.orientation === 'portrait' ? 'rounded-[1.25rem]' : 'rounded-[1rem]'
        }`}
      >
        {!failed ? (
          <img
            src={item.src}
            alt={item.alt}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200/80 p-4 text-center text-slate-500">
            <ImageOff className="h-5 w-5" />
          </div>
        )}
      </div>
    </button>
  );
};

export const PhonePreview: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const portraitImages = PREVIEW_IMAGES.filter(
    (img) => img.orientation === 'portrait'
  );
  const wideImages = PREVIEW_IMAGES.filter((img) => img.orientation === 'wide');

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % PREVIEW_IMAGES.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + PREVIEW_IMAGES.length) % PREVIEW_IMAGES.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const activeImage =
    activeIndex !== null ? PREVIEW_IMAGES[activeIndex] : null;

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + PREVIEW_IMAGES.length) % PREVIEW_IMAGES.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % PREVIEW_IMAGES.length
    );
  };

  return (
    <>
      <div className="mx-auto w-full max-w-[780px] space-y-3 sm:space-y-4">
        {/* Top Stack: Three Wide Liquid Glass Feature Strips */}
        <div className="space-y-3 sm:space-y-3.5">
          {wideImages.map((img) => {
            const idx = PREVIEW_IMAGES.findIndex((p) => p.id === img.id);
            return (
              <ImageCard
                key={img.id}
                item={img}
                roundedClass="rounded-[1.25rem]"
                onOpen={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>

        {/* Bottom Row: Large Portrait Screenshots (Stacked vertically on mobile, balanced 2x2 grid on sm+) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4">
          {portraitImages.map((img) => {
            const idx = PREVIEW_IMAGES.findIndex((p) => p.id === img.id);
            return (
              <ImageCard
                key={img.id}
                item={img}
                roundedClass="rounded-[1.5rem]"
                onOpen={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal (Clean — No Caption Text) */}
      {activeImage && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview gambar ${activeIndex + 1} dari ${PREVIEW_IMAGES.length}`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col items-center gap-4"
          >
            {/* Top Bar inside Lightbox: Counter + Close only */}
            <div className="flex w-full items-center justify-end gap-3 text-white">
              <span className="font-mono text-xs tabular-nums text-white/80">
                {activeIndex + 1} / {PREVIEW_IMAGES.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Tutup preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Active Image */}
            <div className="relative flex max-h-[76vh] w-full items-center justify-center">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto sebelumnya"
                className="absolute left-0 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activeImage.src}
                alt={activeImage.alt}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] max-w-[calc(100%-6.25rem)] rounded-2xl border border-white/20 bg-white object-contain shadow-2xl sm:max-w-[calc(100%-7rem)]"
              />

              <button
                type="button"
                onClick={goNext}
                aria-label="Foto berikutnya"
                className="absolute right-0 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
