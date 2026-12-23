import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { TESTIMONIALS } from '../../data/testimonials';

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section className="px-4">
      <SectionHeader title="Parent Testimonials" />

      <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-igc-coral/12 text-igc-coral">
            <Quote className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-igc-light text-igc-navy hover:bg-igc-ice/60 active:scale-95 transition"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-igc-light text-igc-navy hover:bg-igc-ice/60 active:scale-95 transition"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed italic">“{current.quote}”</p>

        <div className="flex items-center justify-between pt-1 border-t border-slate-100">
          <div>
            <p className="text-xs font-bold text-igc-navy">{current.author}</p>
            <p className="text-[11px] text-slate-500">{current.role}</p>
          </div>
          <div className="flex items-center gap-1">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`View testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-4 bg-igc-coral' : 'w-1.5 bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
