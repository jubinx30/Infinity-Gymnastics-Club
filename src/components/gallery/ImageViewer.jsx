import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ImageViewer({ images, currentIndex, onClose, onChangeIndex }) {
  if (currentIndex === null || !images[currentIndex]) return null;

  const current = images[currentIndex];
  const prev = () => onChangeIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  const next = () => onChangeIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 animate-page-in"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery full-screen image preview"
    >
      <div className="flex items-center justify-between text-white">
        <p className="text-xs font-semibold text-white/80">
          {currentIndex + 1} / {images.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center my-3 overflow-hidden">
        <img
          src={current.url}
          alt={current.title}
          className="max-h-full max-w-full rounded-xl object-contain"
        />

        <button
          type="button"
          onClick={prev}
          aria-label="Previous photo"
          className="absolute left-1 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/75 transition"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next photo"
          className="absolute right-1 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/75 transition"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="text-center text-white pb-2">
        <p className="font-display text-xl tracking-wide">{current.title}</p>
        <p className="text-xs text-igc-ice">{current.category}</p>
      </div>
    </div>
  );
}
