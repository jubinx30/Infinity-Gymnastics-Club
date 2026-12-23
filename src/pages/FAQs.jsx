import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import { FAQS } from '../data/faqs';

export default function FAQs() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="FAQs" subtitle="Answers for parents & new gymnasts" />

      <div className="px-4 space-y-2.5">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="rounded-2xl bg-white shadow-card border border-slate-100 overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full flex items-center justify-between gap-3 p-4 text-left"
              >
                <span className="text-sm font-bold text-igc-navy leading-snug">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-igc-coral transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line border-t border-slate-100/80">
                  <div className="pt-2.5">{faq.answer}</div>
                </div>
              )}
            </div>
          );
        })}

        <div className="rounded-2xl bg-igc-navy text-white p-4 mt-4 flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-xl tracking-wide">Still Have Questions?</p>
            <p className="text-xs text-igc-ice">Our front office is happy to help.</p>
          </div>
          <Link to="/contact">
            <Button variant="primary" size="sm">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
