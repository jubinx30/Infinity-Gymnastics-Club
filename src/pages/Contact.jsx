import { MapPin, Phone, MessageSquare, Mail, Clock, Navigation } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import ContactForm from '../components/forms/ContactForm';
import { CLUB_INFO } from '../utils/constants';

export default function Contact() {
  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="Contact IGC" subtitle="1401 Pendale Rd #200, El Paso, TX 79936" />

      <div className="px-4 space-y-4">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={CLUB_INFO.phoneHref}
            className="flex items-center gap-2.5 rounded-2xl bg-igc-coral text-white p-3.5 shadow-card active:scale-[0.98] transition"
          >
            <Phone className="h-5 w-5 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase opacity-90">Call Now</p>
              <p className="text-xs font-bold">{CLUB_INFO.phoneDisplay}</p>
            </div>
          </a>

          <a
            href={CLUB_INFO.textHref}
            className="flex items-center gap-2.5 rounded-2xl bg-igc-navy text-white p-3.5 shadow-card active:scale-[0.98] transition"
          >
            <MessageSquare className="h-5 w-5 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase text-igc-ice">Text Us</p>
              <p className="text-xs font-bold">{CLUB_INFO.textDisplay}</p>
            </div>
          </a>

          <a
            href={CLUB_INFO.emailHref}
            className="flex items-center gap-2.5 rounded-2xl bg-white text-igc-navy p-3.5 shadow-card border border-slate-100 active:scale-[0.98] transition"
          >
            <Mail className="h-5 w-5 shrink-0 text-igc-blue" />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase text-slate-400">Email</p>
              <p className="text-xs font-bold truncate">Email IGC</p>
            </div>
          </a>

          <a
            href={CLUB_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-2xl bg-white text-igc-navy p-3.5 shadow-card border border-slate-100 active:scale-[0.98] transition"
          >
            <Navigation className="h-5 w-5 shrink-0 text-igc-coral" />
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Maps</p>
              <p className="text-xs font-bold">Get Directions</p>
            </div>
          </a>
        </div>

        {/* Location & Office Hours */}
        <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3">
          <div className="flex items-start gap-2.5">
            <MapPin className="h-5 w-5 text-igc-coral shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-lg text-igc-navy leading-none">Gym Location</h2>
              <p className="text-sm text-slate-600 mt-1">{CLUB_INFO.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 pt-2.5 border-t border-slate-100">
            <Clock className="h-5 w-5 text-igc-blue shrink-0 mt-0.5" />
            <div className="flex-1">
              <h2 className="font-display text-lg text-igc-navy leading-none">Office Hours</h2>
              <div className="mt-1.5 space-y-1">
                {CLUB_INFO.officeHours.map((oh) => (
                  <div key={oh.day} className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700">{oh.day}</span>
                    <span className="text-slate-500">{oh.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map Embed */}
        <div className="rounded-2xl overflow-hidden shadow-card border border-slate-200 bg-white">
          <iframe
            title="Infinity Gymnastics Club Map"
            src={CLUB_INFO.mapsEmbedUrl}
            className="w-full h-48 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3">
          <h2 className="font-display text-2xl text-igc-navy leading-none">Send a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
