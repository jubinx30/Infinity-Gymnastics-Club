import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-b-[1.75rem] bg-igc-navy text-white shadow-card">
      <div className="relative h-[320px] w-full">
        <img
          src="https://infinitygymnasticsclub.com/wp-content/uploads/2025/03/Infinity_Gymnastics-Club-competitive-girls-classes-slider-02.jpg"
          alt="Infinity Gymnastics Club athletes training"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06183b] via-[#06183b]/55 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-4 pb-5 space-y-3">
          <h1 className="text-[21px] sm:text-[22px] font-extrabold leading-[1.15] tracking-tight text-white drop-shadow-sm">
            Where Focus,
            <br />
            Strength, and
            <br />
            Growth Have <span className="text-[#f5c542]">No Limits!</span>
          </h1>

          <div className="flex items-center gap-2.5">
            <Link to="/programs" className="flex-1">
              <Button variant="primary" size="sm" fullWidth className="py-2.5">
                Explore Programs
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
            <Link to="/enroll" className="flex-1">
              <Button variant="outlineLight" size="sm" fullWidth className="py-2.5">
                Enroll Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
