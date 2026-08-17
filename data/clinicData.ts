export interface Doctor {
  id: string;
  name: string;
  slug: string;
  credentials: string;
  designation: string;
  experience: string;
  specializations: string[];
  bio: string;
  image: string;
  consultationHours: string;
}

export interface Treatment {
  id: string;
  slug: string;
  name: string;
  category: 'skin' | 'hair' | 'laser' | 'aesthetic';
  categoryLabel: string;
  shortDescription: string;
  description: string;
  concernsAddressed: string[];
  suitableFor: string[];
  approach: string[];
  whatToExpect: string;
  faqs: { question: string; answer: string }[];
  image: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  patientName: string;
  rating: number;
  treatmentName: string;
  reviewText: string;
  source: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'clinic' | 'doctor' | 'treatment' | 'technology';
  categoryLabel: string;
  image: string;
  caption: string;
}

export const clinicInfo = {
  name: "Saanvi's Laser, Skin & Hair Clinic",
  tagline: "Advanced Skin, Hair & Laser Care in Hyderabad",
  supportingText: "Personalized dermatology and aesthetic care designed around your individual skin and hair concerns.",
  area: "Banjara Hills",
  city: "Hyderabad",
  state: "Telangana",
  address: "Opp. Bank of Bahrain & Kuwait, EAPL Ascent, Erramanzil Colony, Banjara Hills, Hyderabad, Telangana 500082, India",
  phone: "+91 98482 30000",
  phoneRaw: "+919848230000",
  hours: "Monday – Saturday: 11:00 AM – 8:00 PM",
  sunday: "Closed",
  googleMapsUrl: "https://www.google.com/maps/place/Saanvi's+laser+,skin+%26+hair+clinic/@17.4170891,77.2326838,9z/",
  practoUrl: "https://www.practo.com/hyderabad/clinic/saanvis-laser-skin-and-hair-clinic-banjara-hills",
  logo: "/images/logo.png",
};

export const doctorSandeep: Doctor = {
  id: "dr-sandeep-gss",
  name: "Dr. Sandeep G.S.S.",
  slug: "sandeep-gss",
  credentials: "MBBS, MD – Dermatology, Venereology & Leprosy",
  designation: "Senior Dermatologist, Dermatosurgeon & Aesthetic Specialist",
  experience: "15 years overall experience",
  specializations: [
    "Dermatologist",
    "Immunodermatologist",
    "Dermatosurgeon",
    "Pediatric Dermatologist",
    "Aesthetic Dermatologist"
  ],
  bio: "Dr. Sandeep G.S.S. is an esteemed dermatologist and dermatosurgeon practicing at Saanvi's Laser, Skin & Hair Clinic in Banjara Hills, Hyderabad. With 15 years of comprehensive medical and aesthetic dermatology experience, Dr. Sandeep focuses on thoughtful diagnosis, evidence-based skin and hair treatments, laser therapies, and personalized patient care.",
  image: "/images/doctor-sandeep.jpg",
  consultationHours: "Monday – Saturday: 11:00 AM – 8:00 PM (By Appointment)"
};

export const treatmentsData: Treatment[] = [
  {
    id: "acne-treatment",
    slug: "acne-treatment",
    name: "Acne Treatment",
    category: "skin",
    categoryLabel: "Skin Care",
    shortDescription: "Personalized clinical evaluation and dermatological care for active acne and breakout control.",
    description: "Acne requires a methodical approach that addresses root causes such as sebum overproduction, inflammation, bacterial growth, and clogged pores. Dr. Sandeep evaluates your skin type, hormonal factors, and acne severity to curate an effective clinical management plan.",
    concernsAddressed: ["Active acne breakouts", "Comedonal acne (blackheads & whiteheads)", "Inflammatory papules & pustules", "Cystic acne"],
    suitableFor: ["Teenagers and adults experiencing active breakouts", "Persistent acne unresponsive to over-the-counter care"],
    approach: [
      "Clinical skin analysis & medical history evaluation",
      "Customized topical and systemic medical therapy",
      "Guidance on non-comedogenic skincare routines",
      "Follow-up monitoring to minimize scarring risks"
    ],
    whatToExpect: "Your doctor will assess your individual skin type and degree of inflammation during consultation to outline a structured clinical regimen.",
    faqs: [
      { question: "How long does acne treatment take to show improvement?", answer: "Noticeable improvement usually unfolds over several weeks as skin cell turnover and anti-inflammatory therapies take effect." },
      { question: "Do I need a preliminary consultation?", answer: "Yes, an initial clinical consultation is essential to identify your precise acne classification and prescribe appropriate care." }
    ],
    image: "/images/treatment-acne.jpg",
    featured: true
  },
  {
    id: "acne-scar-treatment",
    slug: "acne-scar-treatment",
    name: "Acne Scar Treatment",
    category: "skin",
    categoryLabel: "Skin Care",
    shortDescription: "Targeted clinical modalities aimed at improving skin texture and reducing the depth of acne scars.",
    description: "Post-acne scarring occurs when deep inflammation damages dermal tissue. Treatment strategies focus on stimulating collagen synthesis, remodeling scar tissue, and smoothing skin texture.",
    concernsAddressed: ["Ice-pick scars", "Boxcar scars", "Rolling scars", "Post-inflammatory hyperpigmentation"],
    suitableFor: ["Individuals with healed acne wishing to restore skin texture"],
    approach: [
      "Dermatological scar depth evaluation",
      "Multi-modality plan selection based on scar type",
      "Collagen stimulation and skin resurfacing techniques",
      "Structured post-procedure skin maintenance"
    ],
    whatToExpect: "Scars vary significantly in depth and texture. Dr. Sandeep will examine your skin to recommend the most suitable resurfacing protocol.",
    faqs: [
      { question: "Can acne scars be completely removed?", answer: "While complete removal is rarely guaranteed, clinical treatments significantly reduce scar depth and refine overall skin texture." }
    ],
    image: "/images/hero.jpg",
    featured: true
  },
  {
    id: "pigmentation-treatment",
    slug: "pigmentation-treatment",
    name: "Pigmentation Treatment",
    category: "skin",
    categoryLabel: "Skin Care",
    shortDescription: "Comprehensive care for melasma, sun spots, hyperpigmentation, and uneven tone.",
    description: "Hyperpigmentation is caused by an overproduction of melanin due to sun exposure, hormonal fluctuations, or post-inflammatory changes. Clinical management focuses on regulating melanin synthesis and gentle skin renewal.",
    concernsAddressed: ["Melasma", "Sun spots & freckles", "Post-inflammatory hyperpigmentation (PIH)", "Uneven skin tone"],
    suitableFor: ["Patients seeking even, radiant skin tone under professional guidance"],
    approach: [
      "Wood's lamp or clinical skin evaluation",
      "Targeted depigmenting medical therapy",
      "Laser or chemical resurfacing recommendations when appropriate",
      "Strict broad-spectrum photo-protection guidance"
    ],
    whatToExpect: "Pigmentation care requires consistent sun protection and steady adherence to prescribed dermatological care.",
    faqs: [
      { question: "Is pigmentation treatment safe for Indian skin tones?", answer: "Yes, Dr. Sandeep utilizes dermatological protocols tailored specifically for South Asian skin types to avoid post-treatment dark spots." }
    ],
    image: "/images/hero.jpg",
    featured: true
  },
  {
    id: "laser-hair-removal",
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    category: "laser",
    categoryLabel: "Laser Care",
    shortDescription: "Precision laser technology for long-term reduction of unwanted facial and body hair.",
    description: "Laser hair reduction targets hair follicle pigment, selective thermal energy destroying root structures while protecting surrounding epidermal skin.",
    concernsAddressed: ["Unwanted facial hair", "Body hair (arms, legs, back, underarms)", "Ingrown hair & folliculitis"],
    suitableFor: ["Men and women seeking comfortable, long-term hair reduction"],
    approach: [
      "Skin type and hair thickness assessment",
      "Customized laser fluence parameter settings",
      "Cooling protocols for enhanced comfort",
      "Scheduled session cadence tailored to hair growth cycles"
    ],
    whatToExpect: "Hair grows in distinct phases. Multiple sessions spaced several weeks apart are standard for thorough reduction.",
    faqs: [
      { question: "Is laser hair removal painful?", answer: "Most patients experience a minor snapping sensation accompanied by active skin cooling to ensure comfort throughout." }
    ],
    image: "/images/treatment-laser.jpg",
    featured: true
  },
  {
    id: "prp-hair-treatment",
    slug: "prp-hair-treatment",
    name: "PRP Hair Treatment",
    category: "hair",
    categoryLabel: "Hair Care",
    shortDescription: "Platelet-Rich Plasma therapy designed to nourish hair follicles and support hair density.",
    description: "PRP hair therapy utilizes concentrated growth factors derived from the patient's own blood sample to stimulate dormant hair follicles, enhance scalp microcirculation, and encourage hair density.",
    concernsAddressed: ["Pattern hair thinning (Androgenetic Alopecia)", "Hair shedding & loss", "Dormant follicle rejuvenation"],
    suitableFor: ["Patients in early to moderate stages of hair thinning"],
    approach: [
      "Scalp and hair follicle examination",
      "Autologous platelet isolation via centrifugation",
      "Targeted scalp micro-injections into thinning zones",
      "Complementary medical hair growth therapy"
    ],
    whatToExpect: "Your doctor will assess your scalp condition to establish whether PRP is recommended for your specific hair loss pattern.",
    faqs: [
      { question: "Is PRP hair treatment safe?", answer: "Because PRP uses your body's own plasma, the risk of allergic reaction is extremely low." }
    ],
    image: "/images/treatment-hair.jpg",
    featured: true
  },
  {
    id: "laser-resurfacing",
    slug: "laser-resurfacing",
    name: "Laser Resurfacing",
    category: "laser",
    categoryLabel: "Laser Care",
    shortDescription: "Advanced laser fractional resurfacing for skin renewal, tone refinement, and fine line smoothing.",
    description: "Fractional laser resurfacing creates micro-thermal treatment zones that trigger the body's natural wound healing response, replacing aged cells with fresh, collagen-rich skin.",
    concernsAddressed: ["Rough skin texture", "Fine lines & enlarged pores", "Superficial scarring & sun damage"],
    suitableFor: ["Individuals desiring skin texture renewal and youthful radiance"],
    approach: [
      "Comprehensive skin tone & health audit",
      "Pre-treatment skin priming",
      "Precision laser energy delivery with topical comfort measures",
      "Post-procedure soothing barrier care"
    ],
    whatToExpect: "Post-laser skin requires gentle hydration and strict sun avoidance while new skin emerges.",
    faqs: [
      { question: "What is the downtime for laser resurfacing?", answer: "Mild redness and micro-flaking generally resolve within a few days depending on the intensity of the procedure." }
    ],
    image: "/images/treatment-laser.jpg",
    featured: true
  },
  {
    id: "photofacial",
    slug: "photofacial",
    name: "Photofacial",
    category: "laser",
    categoryLabel: "Laser Care",
    shortDescription: "Light-based facial rejuvenation targeting redness, dullness, and light pigmentation.",
    description: "Photofacial uses targeted light energy to break down minor pigment deposits and diffuse redness, boosting overall radiance with minimal downtime.",
    concernsAddressed: ["Dull skin tone", "Mild sun freckling", "Facial flushing & redness"],
    suitableFor: ["Anyone preparing for events or maintaining healthy skin tone"],
    approach: [
      "Skin sensitivity screening",
      "Light spectrum adjustment for target skin depth",
      "Comfort cooling application during treatment"
    ],
    whatToExpect: "A gentle, non-invasive skin brightening option that can be integrated into regular skin health routines.",
    faqs: [
      { question: "Can photofacial be combined with other treatments?", answer: "Yes, Dr. Sandeep often creates multi-step treatment plans tailored to individual skin goals." }
    ],
    image: "/images/clinic-reception.jpg",
    featured: true
  },
  {
    id: "hair-loss-treatment",
    slug: "hair-loss-treatment",
    name: "Hair Loss Treatment",
    category: "hair",
    categoryLabel: "Hair Care",
    shortDescription: "Comprehensive clinical diagnostics and medical care for men's and women's hair shedding.",
    description: "Hair loss can stem from genetics, nutritional deficits, stress, or thyroid imbalances. A thorough medical evaluation pinpoints underlying causes for targeted hair restoration.",
    concernsAddressed: ["Diffused hair loss", "Telogen Effluvium", "Scalp health issues", "Early hairline recession"],
    suitableFor: ["Men and women noticing unusual hair shedding or reduced scalp volume"],
    approach: [
      "Scalp trichoscopy & medical blood panel analysis",
      "Personalized topical and oral prescription therapy",
      "Scalp care regimen optimization"
    ],
    whatToExpect: "Hair regrowth is a gradual biological process requiring consistent clinical guidance and patience.",
    faqs: [
      { question: "When should I see a dermatologist for hair loss?", answer: "It is best to consult early at the first signs of thinning or excessive daily shedding." }
    ],
    image: "/images/treatment-hair.jpg",
    featured: true
  },
  {
    id: "aesthetic-dermatology",
    slug: "aesthetic-dermatology",
    name: "Aesthetic Dermatology",
    category: "aesthetic",
    categoryLabel: "Aesthetic Care",
    shortDescription: "Subtle, natural anti-aging and skin rejuvenation therapies by an expert dermatosurgeon.",
    description: "Aesthetic dermatology focuses on harmonizing facial features, enhancing skin firmness, and restoring natural vitality without artificial or exaggerated appearance.",
    concernsAddressed: ["Loss of volume", "Fine lines & expression wrinkles", "Skin laxity"],
    suitableFor: ["Patients seeking refined, natural aesthetic enhancements"],
    approach: [
      "Facial structure and proportion analysis",
      "Subtle, conservative treatment mapping",
      "Focus on medical safety and natural aesthetics"
    ],
    whatToExpect: "Dr. Sandeep prioritizes balance and medical safety, avoiding over-correction for elegant, natural outcomes.",
    faqs: [
      { question: "Will the results look natural?", answer: "Absolutely. Clinical aesthetic care at Saanvi's emphasizes subtle refinement rather than drastic change." }
    ],
    image: "/images/doctor-sandeep.jpg",
    featured: false
  },
  {
    id: "dermatosurgery-wart-removal",
    slug: "wart-removal",
    name: "Dermatosurgery & Wart Removal",
    category: "skin",
    categoryLabel: "Dermatosurgery",
    shortDescription: "Precise clinical removal of warts, skin tags, moles, and benign skin lesions.",
    description: "Minor dermatosurgical procedures allow for safe, hygienic extraction or ablation of unwanted skin growths under local anesthesia with minimal scarring.",
    concernsAddressed: ["Viral warts", "Skin tags (Acrochordons)", "Seborrheic keratosis", "Benign moles & cysts"],
    suitableFor: ["Patients seeking safe removal of benign skin lesions"],
    approach: [
      "Lesion biopsy or dermoscopic examination",
      "Hygiene-controlled minor surgical procedure",
      "Wound healing and anti-scarring guidance"
    ],
    whatToExpect: "Procedures are performed comfortably in clinic with immediate post-care instructions.",
    faqs: [
      { question: "Is wart removal permanent?", answer: "Removal eliminates the active lesion; proper skin care prevents recurrence." }
    ],
    image: "/images/hero.jpg",
    featured: false
  }
];

export const reviewsData: Review[] = [
  {
    id: "rev-1",
    patientName: "Siddharth R.",
    rating: 5,
    treatmentName: "Acne Scar & Skin Care",
    reviewText: "Dr. Sandeep G.S.S. is extremely patient and thorough. He carefully explained the underlying causes of my acne scars and recommended a step-by-step treatment plan without pushing unnecessary procedures. Very satisfied with the care at Saanvi's Clinic.",
    source: "Verified Practo Review",
    date: "Recent Patient Experience"
  },
  {
    id: "rev-2",
    patientName: "Priyanka M.",
    rating: 5,
    treatmentName: "Laser Hair Removal",
    reviewText: "The clinic environment in Banjara Hills is clean, welcoming, and modern. Dr. Sandeep's staff ensured I was completely comfortable during my laser hair removal sessions. The results have been wonderful.",
    source: "Verified Practo Review",
    date: "Recent Patient Experience"
  },
  {
    id: "rev-3",
    patientName: "Karan V.",
    rating: 5,
    treatmentName: "PRP Hair Treatment",
    reviewText: "I was worried about hair thinning. Dr. Sandeep did a comprehensive scalp audit and prescribed PRP along with medical hair care. His honest, ethical advice is what sets Saanvi's Clinic apart.",
    source: "Verified Practo Review",
    date: "Recent Patient Experience"
  },
  {
    id: "rev-4",
    patientName: "Ananya K.",
    rating: 5,
    treatmentName: "Pigmentation & Skin Rejuvenation",
    reviewText: "Highly professional dermatology clinic in Hyderabad. Dr. Sandeep G.S.S. takes time to listen to your concerns and creates realistic treatment expectations. Extremely smooth consultation process.",
    source: "Verified Practo Review",
    date: "Recent Patient Experience"
  }
];

export const faqsData = [
  {
    question: "Where is Saanvi's Laser, Skin & Hair Clinic located?",
    answer: "The clinic is located in Banjara Hills, Hyderabad, right opposite Bank of Bahrain & Kuwait, EAPL Ascent building, Erramanzil Colony, Banjara Hills, Hyderabad, Telangana 500082."
  },
  {
    question: "What are the clinic's operating hours?",
    answer: "Saanvi's Clinic is open Monday through Saturday from 11:00 AM to 8:00 PM. Sundays are closed."
  },
  {
    question: "Who is the primary doctor at Saanvi's Clinic?",
    answer: "Dr. Sandeep G.S.S. (MBBS, MD – Dermatology, Venereology & Leprosy) is the senior consultant dermatologist and dermatosurgeon leading care at the clinic with over 15 years of experience."
  },
  {
    question: "How can I book an appointment?",
    answer: "You can request an appointment through the 'Book Appointment' button on this website, call the clinic directly at +91 98482 30000, or send a direct WhatsApp consultation request."
  },
  {
    question: "What treatments are offered at the clinic?",
    answer: "Saanvi's Clinic provides comprehensive dermatology care including acne management, acne scar reduction, pigmentation care, PRP hair restoration, laser hair removal, laser resurfacing, photofacials, and dermatosurgery."
  },
  {
    question: "Is prior consultation required before laser or procedural treatments?",
    answer: "Yes, Dr. Sandeep evaluates every patient's skin and medical history in a dedicated consultation before recommending any procedural or laser treatments."
  },
  {
    question: "Does the clinic offer laser hair removal for facial hair?",
    answer: "Yes, safe facial and body laser hair reduction protocols designed for South Asian skin types are available at the clinic."
  },
  {
    question: "What should I bring to my first appointment?",
    answer: "Please bring any previous prescription records, current skincare products you are using, and a list of any known medical allergies."
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Clinic Reception & Consultation Lounge",
    category: "clinic",
    categoryLabel: "Clinic Interior",
    image: "/images/clinic-reception.jpg",
    caption: "Calm, welcoming environment designed for patient comfort."
  },
  {
    id: "gal-2",
    title: "Dr. Sandeep G.S.S. Consultation Room",
    category: "doctor",
    categoryLabel: "Doctor & Care",
    image: "/images/doctor-sandeep.jpg",
    caption: "Private consultation room equipped for comprehensive skin and scalp evaluations."
  },
  {
    id: "gal-3",
    title: "Laser Procedure Suite",
    category: "treatment",
    categoryLabel: "Treatment Room",
    image: "/images/treatment-laser.jpg",
    caption: "Clean, hygienic procedural room for laser and aesthetic treatments."
  },
  {
    id: "gal-4",
    title: "Advanced Skin Diagnostic & Laser Care",
    category: "technology",
    categoryLabel: "Clinical Equipment",
    image: "/images/treatment-acne.jpg",
    caption: "State-of-the-art dermatological equipment for precise clinical delivery."
  }
];
