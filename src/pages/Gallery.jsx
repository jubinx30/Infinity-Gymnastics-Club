import { useState, useMemo } from 'react';
import PageHeader from '../components/common/PageHeader';
import ImageViewer from '../components/gallery/ImageViewer';
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from '../data/gallery';

export default function Gallery() {
  const [category, setCategory] = useState('All');
  const [viewerIndex, setViewerIndex] = useState(null);

  const filtered = useMemo(() => {
    if (category === 'All') return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === category);
  }, [category]);

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="Photo Gallery" subtitle="Training, competitions & club moments" />

      <div className="px-4 space-y-4">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                category === cat
                  ? 'bg-igc-coral text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setViewerIndex(idx)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 shadow-card text-left active:scale-[0.98] transition"
            >
              <img
                src={item.url}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-igc-navy/80 via-transparent to-transparent flex items-end p-2.5">
                <p className="text-[11px] font-bold text-white leading-tight line-clamp-2">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ImageViewer
        images={filtered}
        currentIndex={viewerIndex}
        onClose={() => setViewerIndex(null)}
        onChangeIndex={setViewerIndex}
      />
    </div>
  );
}
