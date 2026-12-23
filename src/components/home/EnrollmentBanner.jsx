import { Link } from 'react-router-dom';
import { ArrowRight, Trophy } from 'lucide-react';
import Button from '../common/Button';

export default function EnrollmentBanner() {
  return (
    <section className="px-4 pb-2">
      <div className="rounded-2xl bg-gradient-to-r from-[#0a2d6b] via-[#0d3b86] to-[#164da8] p-4 text-white shadow-card flex flex-col items-center text-center space-y-3">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-igc-gold shrink-0" />
          <h2 className="text-base font-extrabold tracking-tight text-white">
            Ready to Enroll Your Gymnast?
          </h2>
        </div>

        <Link to="/contact">
          <Button variant="outlineLight" size="sm">
            Contact Us
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
