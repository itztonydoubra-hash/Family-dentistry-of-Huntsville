export interface Service {
  id:         string;
  name:       string;
  emoji:      string;
  tagline:    string;
  summary:    string;
  about:      string;
  benefits:   string[];
  steps:      string[];
  duration:   string;
  price:      string;
  popular:    boolean;
  category:   'general' | 'cosmetic' | 'restorative' | 'implants' | 'sedation' | 'preventive' | 'emergency' | 'imaging' | 'pediatric';
  img:        string;
  heroImg:    string;
  faqs:       { q: string; a: string }[];
  color:      string;
  bgColor:    string;
}

export const services: Service[] = [
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    emoji: '🦷',
    tagline: 'The permanent solution for a complete, confident smile.',
    summary: 'State-of-the-art titanium implants that look, feel and function exactly like natural teeth — a life-changing, lasting solution for missing teeth.',
    about: 'Dental implants are the gold standard for replacing missing teeth. A titanium implant post is precisely placed into the jawbone, where it fuses naturally over time. Once healed, a custom-crafted porcelain crown is attached — creating a tooth that is virtually indistinguishable from your natural teeth. Unlike dentures or bridges, implants preserve jawbone and facial structure.',
    benefits: ['Permanent, natural-looking result', 'Prevents jawbone loss and facial sagging', 'No adhesives or removal — care like natural teeth', 'Prevents surrounding teeth from shifting', 'Can last a lifetime with proper care', 'Restores full confidence in eating and speaking'],
    steps: ['Comprehensive consultation and 3D imaging', 'Personalized implant treatment plan', 'Implant post placement procedure', 'Healing and osseointegration period (3–6 months)', 'Abutment placement', 'Custom crown attachment and final fitting'],
    duration: '3–6 months overall',
    price: '[PLACEHOLDER: Contact office for pricing]',
    popular: true,
    category: 'implants',
    img:     'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=640&h=420&fit=crop&q=85',
    heroImg: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1280&h=640&fit=crop&q=85',
    faqs: [
      { q: 'Am I a good candidate for implants?', a: 'Most adults with good general health are candidates. A thorough evaluation including bone density assessment is required. We\'ll advise you at your consultation.' },
      { q: 'Is the implant procedure painful?', a: 'The procedure is performed under local anesthesia. Most patients report minimal discomfort, comparable to a tooth extraction. We also offer sedation options for anxious patients.' },
    ],
    color: 'text-crimson-700', bgColor: 'bg-crimson-50',
  },
  {
    id: 'teeth-whitening',
    name: 'Teeth Whitening',
    emoji: '✨',
    tagline: 'Reveal your most radiant, confident smile.',
    summary: 'Professional-grade whitening treatments that deliver noticeably brighter results safely under the supervision of our dental team.',
    about: 'Professional teeth whitening delivers dramatically better and safer results than over-the-counter products. Our customized whitening treatments are designed to match your desired shade while protecting your enamel and gum tissue. We offer both in-office and take-home options tailored to your lifestyle.',
    benefits: ['Visibly whiter smile in one visit or less', 'Safe and supervised by dental professionals', 'Custom-fitted trays for even, consistent results', 'Natural-looking, gradual whitening', 'Long-lasting results with simple maintenance'],
    steps: ['Shade assessment and clinical evaluation', 'Custom tray fabrication (take-home) or in-office preparation', 'Whitening treatment applied', 'Progress evaluation and shade comparison', 'Aftercare instructions and maintenance kit'],
    duration: '1 hour (in-office) or 1–2 weeks (take-home)',
    price: '[PLACEHOLDER: Contact office for pricing]',
    popular: true,
    category: 'cosmetic',
    img:     'https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=640&h=420&fit=crop&q=85',
    heroImg: 'https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=1280&h=640&fit=crop&q=85',
    faqs: [
      { q: 'How long do whitening results last?', a: 'Results typically last 1–3 years with proper care. Touch-up treatments can extend longevity.' },
    ],
    color: 'text-gold-600', bgColor: 'bg-gold-50',
  },
  {
    id: 'dental-cleaning',
    name: 'Dental Cleanings',
    emoji: '🪥',
    tagline: 'The foundation of a healthy, lasting smile.',
    summary: 'Professional cleanings remove plaque and tartar buildup your brush can\'t reach — protecting your teeth, gums and overall health.',
    about: 'Regular professional dental cleanings are your most important defense against tooth decay and gum disease. Our skilled hygienists use the latest ultrasonic and hand-scaling tools to thoroughly remove all plaque and calculus deposits, polish your teeth, and check the health of your gums. Combined with a comprehensive exam, cleanings form the cornerstone of preventive dental care.',
    benefits: ['Removes hardened tartar your brush cannot reach', 'Prevents gum disease and tooth loss', 'Freshens breath significantly', 'Early detection of decay and oral health issues', 'Polished, brighter-feeling teeth', 'Personalized home care coaching'],
    steps: ['Medical and dental history review', 'Periodontal pocket depth charting', 'Ultrasonic and hand scaling', 'Flossing between all teeth', 'Polishing and fluoride treatment', 'Oral hygiene instruction and care plan'],
    duration: '45–60 minutes',
    price: '[PLACEHOLDER: Check with insurance / contact office]',
    popular: true,
    category: 'preventive',
    img:     'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=640&h=420&fit=crop&q=85',
    heroImg: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1280&h=640&fit=crop&q=85',
    faqs: [
      { q: 'How often should I get a dental cleaning?', a: 'Most patients benefit from cleanings every 6 months. Patients with gum disease or other risk factors may need more frequent visits. We\'ll recommend the right schedule for you.' },
    ],
    color: 'text-crimson-700', bgColor: 'bg-crimson-50',
  },
  {
    id: 'sedation-dentistry',
    name: 'Sedation Dentistry',
    emoji: '😴',
    tagline: 'Comfortable, stress-free dental care — even if you\'re afraid.',
    summary: 'Safe, effective sedation options help anxious patients and complex cases experience completely comfortable dental care.',
    about: 'Dental anxiety is one of the most common fears — and it shouldn\'t stand between you and excellent oral health. Our sedation dentistry options allow patients who experience anxiety, have a strong gag reflex, need multiple procedures or simply prefer a more relaxed experience to receive their dental care comfortably and safely.',
    benefits: ['Completely comfortable experience for anxious patients', 'Allows multiple procedures in one visit', 'No memory of the procedure (deeper sedation)', 'Safe and closely monitored throughout', 'Available for all ages', 'Reduces gag reflex sensitivity'],
    steps: ['Anxiety and medical history assessment', 'Selection of appropriate sedation type', 'Pre-sedation instructions provided', 'Sedation administered and monitored', 'Dental treatment completed comfortably', 'Post-sedation recovery and discharge instructions'],
    duration: 'Varies by procedure and sedation type',
    price: '[PLACEHOLDER: Contact office for pricing]',
    popular: true,
    category: 'sedation',
    img:     'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=640&h=420&fit=crop&q=85',
    heroImg: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=1280&h=640&fit=crop&q=85',
    faqs: [
      { q: 'Is sedation dentistry safe?', a: 'Yes. Our team is trained in sedation administration and monitors you continuously throughout the procedure. We review your medical history to ensure the safest approach for you.' },
    ],
    color: 'text-gold-600', bgColor: 'bg-gold-50',
  },
  {
    id: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    emoji: '💎',
    tagline: 'Transform your smile — transform your confidence.',
    summary: 'From subtle enhancements to complete smile makeovers, our cosmetic services are designed to give you the beautiful, natural-looking smile you deserve.',
    about: 'Your smile is one of the first things people notice — and you deserve to love it. Our comprehensive cosmetic dental services range from professional whitening and composite bonding to porcelain veneers and full smile makeovers. Every cosmetic treatment is carefully planned to complement your facial features and achieve natural-looking, stunning results.',
    benefits: ['Dramatic improvement in smile aesthetics', 'Natural-looking, customized results', 'Boosts confidence and self-esteem', 'Variety of options at different price points', 'Long-lasting results with proper care', 'Can address multiple concerns at once'],
    steps: ['Comprehensive smile evaluation and consultation', 'Digital smile design preview', 'Personalized cosmetic treatment plan', 'Treatment delivered by experienced cosmetic dentist', 'Follow-up care and maintenance guidance'],
    duration: 'Varies by treatment selected',
    price: '[PLACEHOLDER: Contact office for personalized quote]',
    popular: true,
    category: 'cosmetic',
    img:     'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=640&h=420&fit=crop&q=85',
    heroImg: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1280&h=640&fit=crop&q=85',
    faqs: [
      { q: 'How do I know which cosmetic treatment is right for me?', a: 'During your consultation, we\'ll evaluate your teeth, discuss your goals and budget, and recommend the most suitable options. We never pressure patients — we guide them.' },
    ],
    color: 'text-crimson-700', bgColor: 'bg-crimson-50',
  },
  {
    id: 'diagnostic-imaging',
    name: 'Diagnostic Imaging',
    emoji: '🔬',
    tagline: 'Advanced technology for precise, early diagnosis.',
    summary: 'State-of-the-art digital X-rays, 3D cone beam imaging and intraoral cameras for the most accurate diagnosis with minimal radiation.',
    about: 'Our state-of-the-art diagnostic imaging technology allows us to detect problems early, plan treatments precisely and explain findings to patients in a clear, visual way. Digital X-rays use up to 90% less radiation than traditional film X-rays. Our 3D cone beam CT scanner provides detailed three-dimensional views for implant planning and complex cases.',
    benefits: ['Early detection of decay, disease and structural issues', 'Up to 90% less radiation than conventional X-rays', '3D imaging for precise implant and surgical planning', 'Intraoral cameras show you exactly what we see', 'Digital records accessible instantly', 'Faster, more comfortable patient experience'],
    steps: ['Clinical examination and imaging needs assessment', 'Digital X-rays taken (panoramic, bitewing, periapical)', '3D cone beam CT if indicated', 'Intraoral photography', 'Images reviewed and explained to patient', 'Treatment planning based on findings'],
    duration: '15–30 minutes',
    price: '[PLACEHOLDER: Check with insurance / contact office]',
    popular: false,
    category: 'imaging',
    img:     'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=640&h=420&fit=crop&q=85',
    heroImg: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1280&h=640&fit=crop&q=85',
    faqs: [
      { q: 'Are dental X-rays safe?', a: 'Yes. Modern digital X-rays use very low levels of radiation. We follow ALARA principles (As Low As Reasonably Achievable) and only take X-rays when clinically necessary.' },
    ],
    color: 'text-gold-600', bgColor: 'bg-gold-50',
  },
  {
    id: 'dental-treatment',
    name: 'General Dental Treatments',
    emoji: '🩺',
    tagline: 'Comprehensive care for every dental need.',
    summary: 'From fillings and crowns to root canals and extractions — we handle all your dental treatment needs with precision and care.',
    about: 'Our comprehensive general dental services cover everything from treating tooth decay and replacing old fillings to complex restorations, root canal therapy and tooth extractions. We use tooth-colored composite materials wherever possible for natural-looking results, and we always discuss all treatment options with you before proceeding.',
    benefits: ['Comprehensive range of treatments under one roof', 'Tooth-colored restorations for invisible results', 'Modern anesthesia techniques for maximum comfort', 'All treatment costs explained in advance', 'Same-day emergency treatment when possible', 'Gentle, patient-centered approach'],
    steps: ['Diagnosis and treatment planning', 'Written treatment cost estimate provided', 'Treatment delivered at your own pace', 'Follow-up care instructions', 'Regular recall appointments scheduled'],
    duration: 'Varies by treatment',
    price: '[PLACEHOLDER: Contact office for specific treatment pricing]',
    popular: true,
    category: 'general',
    img:     'https://images.unsplash.com/photo-1606811842220-cf3d84bbedc2?w=640&h=420&fit=crop&q=85',
    heroImg: 'https://images.unsplash.com/photo-1606811842220-cf3d84bbedc2?w=1280&h=640&fit=crop&q=85',
    faqs: [
      { q: 'Do you offer tooth-colored fillings?', a: 'Yes. We use composite resin fillings that are matched to the color of your natural teeth, making them virtually invisible.' },
    ],
    color: 'text-crimson-700', bgColor: 'bg-crimson-50',
  },
  {
    id: 'pediatric-dentistry',
    name: "Children's Dentistry",
    emoji: '🌈',
    tagline: 'Building healthy smiles and positive dental habits for life.',
    summary: 'Fun, gentle and positive dental care for children of all ages — creating lifelong healthy habits from the very first visit.',
    about: 'We love seeing young smiles at Family Dentistry of Huntsville! Our child-friendly approach makes dental visits a positive, fun experience from the very first tooth. We use age-appropriate explanations, gentle techniques and plenty of encouragement to help children feel safe and excited about maintaining their oral health.',
    benefits: ['Fun, welcoming child-friendly environment', 'Builds positive associations with dental care', 'Early detection and prevention of childhood decay', 'Age-appropriate education for children and parents', 'Sealants and fluoride treatments for extra protection', 'Orthodontic monitoring as teeth develop'],
    steps: ['Warm welcome and child-friendly introduction', 'Gentle examination of teeth and gums', 'Cleaning, polishing and fluoride treatment', 'Preventive sealants if recommended', 'Education for child and parents on home care', 'Fun incentive for a great visit!'],
    duration: '30–45 minutes',
    price: '[PLACEHOLDER: Check with insurance / contact office]',
    popular: true,
    category: 'pediatric',
    img:     'https://images.unsplash.com/photo-1619897583490-af8e28eed3b8?w=640&h=420&fit=crop&q=85',
    heroImg: 'https://images.unsplash.com/photo-1619897583490-af8e28eed3b8?w=1280&h=640&fit=crop&q=85',
    faqs: [
      { q: 'When should my child first see a dentist?', a: 'The American Academy of Pediatric Dentistry recommends a child\'s first dental visit by their first birthday or when their first tooth appears.' },
    ],
    color: 'text-gold-600', bgColor: 'bg-gold-50',
  },
];

export const serviceCategories = [
  { id: 'all',        label: 'All Services'       },
  { id: 'preventive', label: 'Preventive'         },
  { id: 'cosmetic',   label: 'Cosmetic'           },
  { id: 'implants',   label: 'Implants'           },
  { id: 'general',    label: 'General Treatment'  },
  { id: 'sedation',   label: 'Sedation'           },
  { id: 'imaging',    label: 'Imaging'            },
  { id: 'pediatric',  label: "Children's"         },
];
