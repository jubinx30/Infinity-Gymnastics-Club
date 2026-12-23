export const CLUB_INFO = {
  name: 'Infinity Gymnastics Club',
  shortName: 'IGC',
  tagline: 'Where Focus, Strength, and Growth Have No Limits!',
  subtitle: 'Where Champions Train!',
  logoUrl: 'https://infinitygymnasticsclub.com/wp-content/uploads/2025/02/IGC_Logo.png',
  websiteUrl: 'https://infinitygymnasticsclub.com',
  address: '1401 Pendale Rd #200, El Paso, TX 79936',
  phoneDisplay: '915 594-7223',
  phoneHref: 'tel:9155947223',
  textDisplay: '915 330-3343',
  textHref: 'sms:+19153303343',
  email: 'Infinitygymnasticsclub@gmail.com',
  emailHref: 'mailto:Infinitygymnasticsclub@gmail.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1401+Pendale+Rd+%23200+El+Paso+TX+79936',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=1401%20Pendale%20Rd%20%23200,%20El%20Paso,%20TX%2079936&t=&z=15&ie=UTF8&iwloc=&output=embed',
  officeHours: [
    { day: 'Monday – Friday', hours: '3:30 PM – 7:30 PM' },
    { day: 'Saturday', hours: '8:00 AM – 1:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ],
  socials: {
    facebook: 'https://www.facebook.com/IGCgym',
    instagram: 'https://www.instagram.com/infinitygymnasticsclub/',
    youtube: 'https://www.youtube.com/@infinitygymnasticsclubigc9836',
  },
  documents: {
    enrollmentCard:
      'https://infinitygymnasticsclub.com/wp-content/uploads/2025/08/Enrollment-Card-2025-2026.pdf',
    halloweenFlyer:
      'https://infinitygymnasticsclub.com/wp-content/uploads/2026/09/Halloween-Party_2026-FLYER.pdf',
  },
};

export const WP_API_BASE =
  import.meta.env.VITE_WP_API_BASE || 'https://infinitygymnasticsclub.com/wp-json/wp/v2';

export const AUTH_API_BASE = import.meta.env.VITE_AUTH_API_BASE || '';
