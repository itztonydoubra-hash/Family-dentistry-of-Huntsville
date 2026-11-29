// ═══════════════════════════════════════════════════════════════
// FAMILY DENTISTRY OF HUNTSVILLE — PRACTICE DATA
// Items marked [PLACEHOLDER] must be verified with the practice.
// ═══════════════════════════════════════════════════════════════

export const practice = {
  name:       'Family Dentistry of Huntsville',
  shortName:  'FDH',
  tagline:    'Quality Dentistry in a Caring, Comfortable Environment',
  subTagline: 'Serving Huntsville, TX & Surrounding Communities',
  email:      '[PLACEHOLDER: practice@familydentistryhuntsville.com]',

  address: {
    street:   '[PLACEHOLDER: Street Address]',
    city:     'Huntsville',
    state:    'TX',
    zip:      '[PLACEHOLDER: ZIP]',
    full:     '[PLACEHOLDER: Street Address], Huntsville, TX [ZIP]',
    mapsLink: 'https://www.google.com/maps/place/Huntsville,+TX',
    mapsEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55000!2d-95.5505!3d30.7238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640b6f4c671a4c3%3A0x7b1f89d80e3a8e22!2sHuntsville%2C%20TX!5e0!3m2!1sen!2sus!4v1',
  },

  contact: {
    phone:          '[PLACEHOLDER: (936) XXX-XXXX]',
    phoneRaw:       '+1936XXXXXXX',
    email:          '[PLACEHOLDER: practice@familydentistryhuntsville.com]',
    sms:            '+1936XXXXXXX',
    emergencyPhone: '[PLACEHOLDER: (936) XXX-XXXX]',
  },

  hours: [
    { day: 'Monday',    open: true,  hours: '[PLACEHOLDER: 8:00 AM – 5:00 PM]' },
    { day: 'Tuesday',   open: true,  hours: '[PLACEHOLDER: 8:00 AM – 5:00 PM]' },
    { day: 'Wednesday', open: true,  hours: '[PLACEHOLDER: 8:00 AM – 5:00 PM]' },
    { day: 'Thursday',  open: true,  hours: '[PLACEHOLDER: 8:00 AM – 5:00 PM]' },
    { day: 'Friday',    open: true,  hours: '[PLACEHOLDER: 8:00 AM – 2:00 PM]' },
    { day: 'Saturday',  open: false, hours: 'Closed' },
    { day: 'Sunday',    open: false, hours: 'Closed' },
  ],

  insurance: {
    accepts: true,
    note: '[PLACEHOLDER: Provide list of accepted insurance plans]',
    plans: [
      '[PLACEHOLDER: Delta Dental]',
      '[PLACEHOLDER: Cigna]',
      '[PLACEHOLDER: MetLife]',
      '[PLACEHOLDER: Aetna]',
      '[PLACEHOLDER: BlueCross BlueShield]',
      '[PLACEHOLDER: Humana]',
    ],
  },

  financing: {
    available: true,
    providers: ['CareCredit', '[PLACEHOLDER: Additional financing options]'],
    note: '[PLACEHOLDER: Confirm financing details with practice before launch]',
  },

  google: {
    rating:  5.0,
    reviews: 89,
    link:    'https://g.page/[PLACEHOLDER]/review',
  },

  social: {
    facebook:  'https://facebook.com/[PLACEHOLDER]',
    instagram: 'https://instagram.com/[PLACEHOLDER]',
    google:    'https://g.page/[PLACEHOLDER]',
  },

  mission: `At Family Dentistry of Huntsville, our goal is to provide you with quality dentistry in a caring and comfortable environment. We offer a comprehensive range of general, cosmetic, and pediatric dental services and treat every patient the way we would our own family. Our state-of-the-art office is equipped with the latest technology to help us provide the highest quality of care. We understand you need individualized care and will work with you to find treatment options that take into account your unique circumstances. Our team is committed to providing you with a positive experience and a lifetime of excellent oral health. We look forward to serving you!`,

  values: [
    { title: 'Family-Centered Care',    desc: 'We treat every patient like a member of our own family — with warmth, respect and genuine compassion.'            },
    { title: 'Clinical Excellence',     desc: 'State-of-the-art technology and evidence-based techniques ensure the highest quality outcomes for every patient.'   },
    { title: 'Comfort & Convenience',   desc: 'From the moment you arrive, we work to ensure your experience is comfortable, relaxed and stress-free.'            },
    { title: 'Individualized Treatment',desc: 'No two smiles are alike. We create personalized treatment plans designed around your specific needs and goals.'      },
    { title: 'Lasting Relationships',   desc: 'We are committed to building lifelong relationships with our patients and families across Huntsville and beyond.'    },
    { title: 'Community First',         desc: 'As a proud member of the Huntsville, TX community, we are dedicated to improving the oral health of every neighbor.' },
  ],
};

// ─── Team ───────────────────────────────────────────────────────
export const team = [
  {
    id:            1,
    name:          '[Dr. First Name Last Name, DDS]',
    role:          'Lead Dentist & Practice Owner',
    dept:          'General, Cosmetic & Implant Dentistry',
    credentials:   '[DDS / DMD] — [PLACEHOLDER: Verify with practice]',
    license:       '[TX License No: XXXXXXX] — [PLACEHOLDER: Verify]',
    education:     '[PLACEHOLDER: Dental School, Graduation Year]',
    bio:           '[PLACEHOLDER: Biography to be provided by the dentist. Include educational background, years of experience, areas of special interest, continuing education and personal interests.]',
    specialties:   ['Dental Implants', 'Cosmetic Dentistry', 'Sedation Dentistry'],
    photo:         'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Lead Dentist at Family Dentistry of Huntsville',
  },
  {
    id:            2,
    name:          '[Dr. First Name Last Name, DDS]',
    role:          'Associate Dentist',
    dept:          'General & Pediatric Dentistry',
    credentials:   '[DDS / DMD] — [PLACEHOLDER: Verify with practice]',
    license:       '[TX License No: XXXXXXX] — [PLACEHOLDER: Verify]',
    education:     '[PLACEHOLDER: Dental School, Graduation Year]',
    bio:           '[PLACEHOLDER: Biography to be provided by the dentist.]',
    specialties:   ['Pediatric Dentistry', 'Preventive Care', 'Orthodontics'],
    photo:         'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Associate Dentist at Family Dentistry of Huntsville',
  },
  {
    id:            3,
    name:          '[Hygienist First Name Last Name, RDH]',
    role:          'Registered Dental Hygienist',
    dept:          'Preventive & Periodontal Care',
    credentials:   '[RDH] — [PLACEHOLDER: Verify with practice]',
    license:       '[TX License No: XXXXXXX] — [PLACEHOLDER: Verify]',
    education:     '[PLACEHOLDER: School, Graduation Year]',
    bio:           '[PLACEHOLDER: Biography to be provided by the hygienist.]',
    specialties:   ['Periodontal Therapy', 'Teeth Cleaning', 'Patient Education'],
    photo:         'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Dental Hygienist at Family Dentistry of Huntsville',
  },
  {
    id:            4,
    name:          '[Office Manager Name]',
    role:          'Office Manager',
    dept:          'Administration & Patient Experience',
    credentials:   '[PLACEHOLDER]',
    license:       'Non-clinical staff member',
    education:     '[PLACEHOLDER]',
    bio:           '[PLACEHOLDER: Biography to be provided by the office manager.]',
    specialties:   ['Insurance Coordination', 'Patient Scheduling', 'Practice Operations'],
    photo:         'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Office Manager at Family Dentistry of Huntsville',
  },
];

// ─── Testimonials ────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1, name: '[Patient First Name] [Last Initial].', location: 'Huntsville, TX',
    stars: 5, treatment: 'Dental Cleaning',
    quote: '[PLACEHOLDER — Genuine patient testimonial to be provided by the practice with written patient consent before publication.]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 2, name: '[Patient First Name] [Last Initial].', location: 'Huntsville, TX',
    stars: 5, treatment: 'Dental Implants',
    quote: '[PLACEHOLDER — Genuine patient testimonial to be provided by the practice with written patient consent before publication.]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 3, name: '[Patient First Name] [Last Initial].', location: 'Huntsville, TX',
    stars: 5, treatment: 'Cosmetic Dentistry',
    quote: '[PLACEHOLDER — Genuine patient testimonial to be provided by the practice with written patient consent before publication.]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 4, name: '[Patient First Name] [Last Initial].', location: 'Madisonville, TX',
    stars: 5, treatment: 'Sedation Dentistry',
    quote: '[PLACEHOLDER — Genuine patient testimonial to be provided by the practice with written patient consent before publication.]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 5, name: '[Patient First Name] [Last Initial].', location: 'Willis, TX',
    stars: 5, treatment: "Children's Dentistry",
    quote: '[PLACEHOLDER — Genuine patient testimonial to be provided by the practice with written patient consent before publication.]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 6, name: '[Patient First Name] [Last Initial].', location: 'Conroe, TX',
    stars: 5, treatment: 'Teeth Whitening',
    quote: '[PLACEHOLDER — Genuine patient testimonial to be provided by the practice with written patient consent before publication.]',
    source: 'Google Review', date: '[Date]',
  },
];

// ─── FAQs ────────────────────────────────────────────────────────
export const faqs = [
  { id: 1,  cat: 'general',      q: 'Are you accepting new patients?',                                  a: 'Yes! We warmly welcome new patients of all ages. You can call us, book online, or fill out our contact form to get started. We look forward to meeting you!' },
  { id: 2,  cat: 'general',      q: 'Do you see children?',                                             a: 'Absolutely. We provide comprehensive pediatric dental care for children of all ages. We love making dental visits fun and positive for our youngest patients!' },
  { id: 3,  cat: 'insurance',    q: 'Do you accept dental insurance?',                                  a: 'Yes, we accept most major dental insurance plans. [PLACEHOLDER: List specific plans accepted]. Please contact our office to verify your specific coverage before your appointment.' },
  { id: 4,  cat: 'insurance',    q: 'What if I don\'t have dental insurance?',                          a: 'We believe everyone deserves quality dental care. We offer flexible financing options through CareCredit and [PLACEHOLDER: other providers]. Our team will work with you to find a payment solution that fits your budget.' },
  { id: 5,  cat: 'appointments', q: 'How do I schedule an appointment?',                                a: 'You can book an appointment by calling our office at [PLACEHOLDER: phone], completing our online booking form, or sending us a message. We\'ll confirm your appointment within one business day.' },
  { id: 6,  cat: 'appointments', q: 'What should I bring to my first appointment?',                     a: 'Please bring a valid photo ID, your insurance card (if applicable), completed new patient forms (sent to you in advance), and a list of any current medications. Arriving 10–15 minutes early is appreciated.' },
  { id: 7,  cat: 'emergency',    q: 'Do you handle dental emergencies?',                                a: 'Yes. We reserve time each day for dental emergency patients. If you are experiencing a dental emergency during office hours, call us immediately. For after-hours emergencies, please call [PLACEHOLDER: emergency line] for guidance.' },
  { id: 8,  cat: 'treatments',   q: 'Do you offer sedation dentistry?',                                 a: 'Yes. We offer sedation options for patients who experience dental anxiety or require more complex procedures. [PLACEHOLDER: Confirm available sedation types with practice — nitrous oxide, oral sedation, IV sedation].' },
  { id: 9,  cat: 'treatments',   q: 'How long does a dental implant procedure take?',                   a: 'The dental implant process typically takes several months from start to finish, as it involves placement, healing (osseointegration) and crown placement. During your consultation, we\'ll give you a personalized timeline.' },
  { id: 10, cat: 'treatments',   q: 'Is teeth whitening safe?',                                         a: 'Yes. Professional teeth whitening performed or supervised by our dental team is safe and effective. We\'ll assess your suitability before recommending the best option for you.' },
  { id: 11, cat: 'general',      q: 'Where are you located in Huntsville, TX?',                         a: `We are located at ${practice.address.full}. [PLACEHOLDER: Add specific landmarks or directions to help patients find you easily.]` },
  { id: 12, cat: 'general',      q: 'What are your office hours?',                                      a: '[PLACEHOLDER: Monday–Thursday 8:00 AM–5:00 PM, Friday 8:00 AM–2:00 PM — verify exact hours with practice before launch]' },
];

export const faqCategories = [
  { id: 'all',          label: 'All Questions'   },
  { id: 'general',      label: 'General'         },
  { id: 'appointments', label: 'Appointments'    },
  { id: 'insurance',    label: 'Insurance'       },
  { id: 'emergency',    label: 'Emergencies'     },
  { id: 'treatments',   label: 'Treatments'      },
];
