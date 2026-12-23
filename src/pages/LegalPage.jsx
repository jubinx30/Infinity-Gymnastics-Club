import PageHeader from '../components/common/PageHeader';
import { CLUB_INFO } from '../utils/constants';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title={title} subtitle={CLUB_INFO.name} />
      <div className="px-4">
        <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3 text-sm text-slate-600 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                Infinity Gymnastics Club respects your privacy and is committed to protecting the
                personal information you share when inquiring about classes, camps, or events.
              </p>
              <p>
                Information submitted through contact or enrollment inquiries (such as parent name,
                student age, phone number, and email) is used solely to communicate regarding club
                programs and scheduling.
              </p>
              <p>
                For full details or privacy questions, please contact us at{' '}
                <a href={CLUB_INFO.emailHref} className="font-bold text-igc-blue underline">
                  {CLUB_INFO.email}
                </a>{' '}
                or visit{' '}
                <a
                  href={`${CLUB_INFO.websiteUrl}/privacy-policy/`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-igc-blue underline"
                >
                  infinitygymnasticsclub.com/privacy-policy
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                By using the Infinity Gymnastics Club mobile application and website, you agree to
                follow club safety policies, attire requirements, and respectful conduct guidelines.
              </p>
              <p>
                Class schedules, clinic dates, and program placements are subject to coach
                evaluation and gym availability. Official enrollment is completed through the club
                office and signed Enrollment Card.
              </p>
              <p>
                View the full terms at{' '}
                <a
                  href={`${CLUB_INFO.websiteUrl}/terms-of-use/`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-igc-blue underline"
                >
                  infinitygymnasticsclub.com/terms-of-use
                </a>
                .
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
