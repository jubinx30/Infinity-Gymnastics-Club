export const BOTTOM_NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/', icon: 'Home' },
  { id: 'programs', label: 'Programs', path: '/programs', icon: 'Award' },
  { id: 'schedule', label: 'Schedule', path: '/schedule', icon: 'CalendarDays' },
  { id: 'events', label: 'Events', path: '/events', icon: 'Sparkles' },
  { id: 'more', label: 'More', path: '/more', icon: 'Menu' },
];

export const MORE_MENU_SECTIONS = [
  {
    title: 'Club & Team',
    items: [
      { label: 'About Us', subtitle: 'Our story & training philosophy', path: '/about', icon: 'Info' },
      { label: 'Mission & Vision', subtitle: 'Our core purpose & values', path: '/about#mission', icon: 'Target' },
      { label: 'Coaches', subtitle: 'Meet our leadership & instructors', path: '/coaches', icon: 'Users' },
      { label: 'Our Team', subtitle: 'Full coaching & office staff', path: '/coaches#team', icon: 'UserCheck' },
    ],
  },
  {
    title: 'Resources & Media',
    items: [
      { label: 'Gallery', subtitle: 'Training, competitions & events', path: '/gallery', icon: 'Image' },
      { label: 'Blog', subtitle: 'News, tips & parent guides', path: '/blog', icon: 'BookOpen' },
      { label: 'FAQs', subtitle: 'Common questions answered', path: '/faqs', icon: 'HelpCircle' },
    ],
  },
  {
    title: 'Enrollment & Downloads',
    items: [
      { label: 'Enroll Now', subtitle: 'Submit an enrollment inquiry', path: '/enroll', icon: 'ClipboardCheck' },
      {
        label: 'Download Application',
        subtitle: 'Enrollment Card 2025–2026 (PDF)',
        href: 'https://infinitygymnasticsclub.com/wp-content/uploads/2025/08/Enrollment-Card-2025-2026.pdf',
        icon: 'FileDown',
        external: true,
      },
      {
        label: 'Download Gymnastics Guide',
        subtitle: 'Parent & athlete starter guide',
        path: '/faqs',
        icon: 'FileText',
      },
    ],
  },
  {
    title: 'Support & Legal',
    items: [
      { label: 'Contact Us', subtitle: 'Call, text, email or directions', path: '/contact', icon: 'Phone' },
      { label: 'Privacy Policy', subtitle: 'How we protect your information', path: '/privacy-policy', icon: 'Shield' },
      { label: 'Terms & Conditions', subtitle: 'Club & website terms of use', path: '/terms', icon: 'ScrollText' },
    ],
  },
];
