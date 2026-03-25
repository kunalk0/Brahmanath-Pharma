const logoUrl = "https://brahmanathpharma.com/logo/Brahmanath-logo.webp";

const heroSlides = [
  {
    image: "https://brahmanathpharma.com/img/slides/slide1.webp",
    eyebrow: "Ayurvedic Manufacturing Since 2015",
    title: "From Brahmanath Pharma's legacy website to a commerce-ready Ayurvedic platform.",
    text: "We preserved the core story, offerings, and brand identity of Brahmanath Pharma while turning the experience into a modern catalog and enquiry-commerce flow."
  },
  {
    image: "https://brahmanathpharma.com/img/slides/slide2.webp",
    eyebrow: "FDA Approved, GMP Certified",
    title: "Authentic Ayurvedic formulations with a clean buying and enquiry journey.",
    text: "Browse classical and proprietary products, filter by category, and submit retail or manufacturing enquiries from one place."
  },
  {
    image: "https://brahmanathpharma.com/img/slides/slide3.webp",
    eyebrow: "Third-Party Manufacturing",
    title: "A stronger digital front door for customers, distributors, and manufacturing partners.",
    text: "The site highlights tablet, ghrita, tailam, churna, and ointment manufacturing services alongside the product catalog."
  },
  {
    image: "https://brahmanathpharma.com/img/slides/B_Slide4.webp",
    eyebrow: "Traditional Knowledge, Modern Experience",
    title: "Same Brahmanath color story and Ayurvedic focus, rebuilt for online growth.",
    text: "Rich visuals, responsive product discovery, and server-backed order capture create a foundation for a future payment gateway or admin panel."
  }
];

const categoryMeta = {
  Ghrita: {
    image: "https://brahmanathpharma.com/img/ghrita/panchtikta_ghrita.webp",
    blurb: "Medicated ghee formulations rooted in classical Ayurveda.",
    leadTime: "Ships in 3-5 business days"
  },
  Guggul: {
    image: "https://brahmanathpharma.com/img/guggul/kaishor_guggul.webp",
    blurb: "Traditional guggul-based tablets crafted for balanced wellness support.",
    leadTime: "Ships in 3-5 business days"
  },
  Rasakalpa: {
    image: "https://brahmanathpharma.com/img/rassakalpa/mahawatvidhwasan_rasa.webp",
    blurb: "Classic rasa formulations prepared with process discipline and care.",
    leadTime: "Ships in 4-6 business days"
  },
  Vati: {
    image: "https://brahmanathpharma.com/img/vati/avipattikar_vati.webp",
    blurb: "Ayurvedic vati ranges with broad daily-use relevance across concerns.",
    leadTime: "Ships in 3-5 business days"
  },
  Ghanvati: {
    image: "https://brahmanathpharma.com/img/ghanvati/guduchi_ghanvati.webp",
    blurb: "Concentrated herbal extract tablets for focused wellness routines.",
    leadTime: "Ships in 3-5 business days"
  },
  Tailam: {
    image: "https://brahmanathpharma.com/img/tailum/dhanvantaram_tailum.webp",
    blurb: "External-use Ayurvedic oils made for massage, care, and recovery rituals.",
    leadTime: "Ships in 4-6 business days"
  },
  Churna: {
    image: "https://brahmanathpharma.com/img/churna/Isabgol.webp",
    blurb: "Herbal powders prepared for daily digestive and wellness support.",
    leadTime: "Ships in 3-5 business days"
  },
  Proprietary: {
    image: "https://brahmanathpharma.com/img/proprietary/anoact_vati.webp",
    blurb: "Brand-owned formulations designed for targeted consumer and clinic needs.",
    leadTime: "Ships in 4-6 business days"
  }
};

const categoryDescriptions = {
  Ghrita: {
    headline: "Classical ghrita preparations",
    benefits: ["Traditional nourishment", "Holistic wellness support", "Authentic processing standards"]
  },
  Guggul: {
    headline: "Guggul-based classical formulas",
    benefits: ["Daily wellness support", "Classical Ayurvedic usage", "Trusted category staples"]
  },
  Rasakalpa: {
    headline: "Rasa and herbo-mineral preparations",
    benefits: ["Prepared with process discipline", "Formulation heritage", "Clinic-oriented selection"]
  },
  Vati: {
    headline: "Tablets for routine wellness support",
    benefits: ["Convenient dosage form", "Popular household formulas", "Broad product selection"]
  },
  Ghanvati: {
    headline: "Concentrated herbal extract tablets",
    benefits: ["Herbal concentration", "Focused formulations", "Daily-use convenience"]
  },
  Tailam: {
    headline: "Therapeutic Ayurvedic oils",
    benefits: ["External care rituals", "Massage-friendly formats", "Traditional oil preparation"]
  },
  Churna: {
    headline: "Powders with straightforward traditional use",
    benefits: ["Simple regimen compatibility", "Ayurvedic staple format", "Well-known everyday formulas"]
  },
  Proprietary: {
    headline: "Brahmanath signature formulations",
    benefits: ["Brand-led innovation", "Clinic and retail relevance", "Range built for modern demand"]
  }
};

const catalogByCategory = {
  Ghrita: [
    "Panchatikta Ghrita",
    "Brahmi Ghrita",
    "Arjun Ghrita",
    "Ashwagandha Ghrita",
    "Mahathiktakam Ghrita",
    "Shatavari Ghrita",
    "Thiktakam Ghrita",
    "Triphaladi Ghrita"
  ],
  Guggul: [
    "Kaishor Guggul",
    "Trayodashang Guggul",
    "Triphala Guggul",
    "Gokshuradi Guggul",
    "Yograj Guggul",
    "Kanchanar Guggul",
    "Medohar Guggul",
    "Lakshadi Guggul",
    "Simhanad Guggul",
    "Kukkutnakhi Guggul"
  ],
  Rasakalpa: [
    "Mahavatvidhwansan Rasa",
    "Sutshekhar Rasa",
    "Krumikuthar Rasa",
    "Kamdudha Rasa",
    "Laghumalinivasant Rasa",
    "Laghusutshekhar Rasa",
    "Tribhuvankirti Rasa",
    "Arogyavardhini Vati",
    "Chandraprabha Vati",
    "Shankha Vati"
  ],
  Vati: [
    "Avipattikar Vati",
    "Gandharvaharitaki Vati",
    "Gomutraharitaki Vati",
    "Rasapachak Vati",
    "Raktapachak Vati",
    "Mansapachak Vati",
    "Medopachak Vati",
    "Kuberaksh Vati",
    "Asthimajjapachak Vati",
    "Sukshamatriphala Vati"
  ],
  Ghanvati: ["Guduchi Ghanvati", "Gudmaar Ghanvati", "Phaltrikadi Ghanvati"],
  Tailam: [
    "Dhanvantaram Tailam",
    "Jatyadi Tailam",
    "Kasisadi Tailam",
    "Sahacharadi Tailam",
    "Chandanbalalakshadi Tailam",
    "Murivenna Tailam",
    "Ksheerbala Tailam",
    "Karpooradi Tailam",
    "Kottamchukyadi Tailam",
    "Mahanarayan Tailam",
    "Nalpamaradi Tailam",
    "Pinda Tailam",
    "Karpasasthyadi Thailam",
    "Balashwagandhadi Tailam",
    "Eladi Tailam",
    "Gandharvahastyadi Tailam",
    "Neelibhrangadi Keram"
  ],
  Churna: ["Sitopaladi Churna", "Isabgol Churna"],
  Proprietary: [
    "Anoact Vati",
    "Anoact Ointment",
    "Arthrend Oil",
    "Eczact Ointment",
    "Lexocare",
    "Arthrend Ointment",
    "Sample Suvarnaprashan"
  ]
};

const customImageMap = {
  "Panchatikta Ghrita": "https://brahmanathpharma.com/img/ghrita/panchtikta_ghrita.webp",
  "Brahmi Ghrita": "https://brahmanathpharma.com/img/ghrita/brahmi_ghrita.webp",
  "Arjun Ghrita": "https://brahmanathpharma.com/img/ghrita/arjun_ghrita.webp",
  "Ashwagandha Ghrita": "https://brahmanathpharma.com/img/ghrita/ashwagandha_ghrita.webp",
  "Mahathiktakam Ghrita": "https://brahmanathpharma.com/img/ghrita/mahatiktham_ghrita.webp",
  "Shatavari Ghrita": "https://brahmanathpharma.com/img/ghrita/shatawari_ghrita.webp",
  "Thiktakam Ghrita": "https://brahmanathpharma.com/img/ghrita/thiktakam_ghrita.webp",
  "Triphaladi Ghrita": "https://brahmanathpharma.com/img/ghrita/triphala_ghrita.webp",
  "Kaishor Guggul": "https://brahmanathpharma.com/img/guggul/kaishor_guggul.webp",
  "Trayodashang Guggul": "https://brahmanathpharma.com/img/guggul/trayodashang_guggul.webp",
  "Triphala Guggul": "https://brahmanathpharma.com/img/guggul/triphala_guggul.webp",
  "Kukkutnakhi Guggul": "https://brahmanathpharma.com/img/guggul/kukkutnakhi_guggul.webp",
  "Mahavatvidhwansan Rasa": "https://brahmanathpharma.com/img/rassakalpa/mahawatvidhwasan_rasa.webp",
  "Arogyavardhini Vati": "https://brahmanathpharma.com/img/rassakalpa/arogyavardhini_vati.webp",
  "Dhanvantaram Tailam": "https://brahmanathpharma.com/img/tailum/dhanvantaram_tailum.webp",
  "Ksheerbala Tailam": "https://brahmanathpharma.com/img/tailum/ksheerbala_tailum.webp",
  "Avipattikar Vati": "https://brahmanathpharma.com/img/vati/avipattikar_vati.webp",
  "Isabgol Churna": "https://brahmanathpharma.com/img/churna/Isabgol.webp",
  "Anoact Vati": "https://brahmanathpharma.com/img/proprietary/anoact_vati.webp",
  "Anoact Ointment": "https://brahmanathpharma.com/img/proprietary/anoact_ointment.webp",
  "Lexocare": "https://brahmanathpharma.com/img/proprietary/Lexocare.webp",
  "Eczact Ointment": "https://brahmanathpharma.com/img/proprietary/eczart_ointment.webp",
  "Arthrend Ointment": "https://brahmanathpharma.com/img/proprietary/arthtred_ointment.webp"
};

const manufacturingServices = [
  {
    title: "Tablet Manufacturing",
    text: "We specialize in the production of high-quality tablets using state-of-the-art technology.",
    image: "https://brahmanathpharma.com/img/Manufacturing_services/Tablet_Manufacturing.webp"
  },
  {
    title: "Ghrita Manufacturing",
    text: "Our Ghrita manufacturing process adheres to strict quality standards to ensure purity and effectiveness.",
    image: "https://brahmanathpharma.com/img/Manufacturing_services/Ghrita_Manufacturing.webp"
  },
  {
    title: "Tailam Manufacturing",
    text: "We excel in the production of traditional Tailam formulations, renowned for their therapeutic benefits.",
    image: "https://brahmanathpharma.com/img/Manufacturing_services/Tailam_Manufacturing.webp"
  },
  {
    title: "Churna Manufacturing",
    text: "Our Churna products are crafted with precision to deliver the full potential of Ayurvedic herbs.",
    image: "https://brahmanathpharma.com/img/Manufacturing_services/Churna_Manufacturing.webp"
  },
  {
    title: "Ointment Manufacturing",
    text: "Experience the healing power of our ointments, carefully crafted to address various skin concerns.",
    image: "https://brahmanathpharma.com/img/Manufacturing_services/Ointment_Manufacturing.webp"
  }
];

const businessModels = [
  {
    title: "Third Party Manufacturing",
    text: "Efficiently expand your product line with high-quality Ayurvedic manufacturing under stringent standards."
  },
  {
    title: "Loan Licensing",
    text: "Diversify your offerings by licensing researched formulations and entering new markets faster."
  },
  {
    title: "Raw Materials Supply",
    text: "Secure a reliable, quality-first supply of ingredients through a trusted sourcing network."
  }
];

const clientHighlights = [
  {
    name: "Two Brothers Organic Farm",
    line: "Rated as India's No 1 Organic farming brand amongst Indian and foreign brands by VOGUE in 2018.",
    focus: "A2 cultured products"
  },
  {
    name: "Sage Ayurveda Medicine Private Limited",
    line: "A specialized chain of Ayurvedic clinics that blends science with tradition.",
    focus: "Ayurvedic clinics"
  },
  {
    name: "Mohada Industries Private Limited",
    line: "Ayurvedic pharmaceutical company focused on lifestyle disease support through classical products.",
    focus: "Pharmaceutical partner"
  },
  {
    name: "Persianlily Healthcare Private Limited",
    line: "Works with an Ayurvedic approach for chronic skin and hair concerns through supportive therapy.",
    focus: "Skin and hair care"
  },
  {
    name: "Ayurlife Pharmaceutical Private Limited",
    line: "Manufactures Ayurvedic and Unani pharmaceutical preparations in a regulated setup.",
    focus: "Manufacturing"
  },
  {
    name: "LY9 Biosciences Private Limited",
    line: "Provides pure, natural, potent, and effective Ayurvedic drug combinations.",
    focus: "Biosciences"
  },
  {
    name: "Sushrut Piles Clinic",
    line: "Ayurvedic center known for traditional piles, fissure, and fistula care options.",
    focus: "Specialty clinic"
  }
];

const faqs = [
  {
    question: "Is this a direct-payment store?",
    answer: "This version is built as a full-stack enquiry-commerce site. Customers can add items to cart and submit an order request, and the backend records every enquiry for follow-up."
  },
  {
    question: "Can manufacturing enquiries be submitted too?",
    answer: "Yes. The contact and checkout experience supports retail, dealership, and manufacturing intent so the team can triage requests properly."
  },
  {
    question: "Can payment gateways or admin dashboards be added later?",
    answer: "Yes. The server and API structure here are designed so Razorpay, Stripe, inventory management, or an admin panel can be layered in next."
  }
];

function makeSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function buildProduct(name, category, index) {
  const categoryInfo = categoryDescriptions[category];
  const image = customImageMap[name] || categoryMeta[category].image;
  const basePrice = 249 + (index % 6) * 70 + category.length * 5;

  return {
    id: makeSlug(name),
    name,
    category,
    price: basePrice,
    moq: category === "Proprietary" ? "50 units" : "24 units",
    pack: category === "Tailam" ? "100 ml / 200 ml" : category === "Ghrita" ? "100 gm / 250 gm" : "30 tabs / 60 tabs",
    image,
    leadTime: categoryMeta[category].leadTime,
    shortDescription: `${categoryInfo.headline}. ${categoryMeta[category].blurb}`,
    description: `${name} is listed on the current Brahmanath Pharma website under the ${category} range. This rebuilt storefront brings it into a searchable commerce experience while preserving the Ayurvedic positioning and category context from the original site.`,
    benefits: categoryInfo.benefits,
    tags: [category, "Ayurveda", "Brahmanath"],
    featured: index < 2
  };
}

const products = Object.entries(catalogByCategory).flatMap(([category, names]) =>
  names.map((name, index) => buildProduct(name, category, index))
);

const siteData = {
  brand: {
    name: "Brahmanath Pharma Pvt Ltd",
    shortName: "Brahmanath Pharma",
    logoUrl,
    supportPhone: ["9987844868", "9762373730", "8483903730"],
    whatsapp: "9762373730",
    email: "info@brahmanathpharma.com",
    officeAddress: "101 Nav Residency CHS Plot No 413/3/1 Near Savtamali Hall Takka Road Panvel 410206",
    manufacturingAddress: "GVX7+Q5R, New Punatgaon Road, Road, Punatgaon, Maharashtra 413725",
    founded: 2015,
    certifications: ["FDA Approved", "GMP Certified"]
  },
  heroSlides,
  about: {
    title: "About Organization",
    intro: "In 2015 two best friends Ayurvedic professionals came together with a common goal of promoting Ayurveda and its benefits to the masses. They started Brahmanath Pharma Pvt Ltd to manufacture Ayurvedic medicine with a deep commitment to quality, purity, and authentic process.",
    body: "The manufacturing unit is presented by the original site as FDA approved and GMP certified, dedicated to high-quality herbal and herbomineral products that promote overall health and well-being through the principles of Ayurveda."
  },
  featureHighlights: [
    { title: "Natural Process", text: "Natural ingredients practiced for thousands of years." },
    { title: "Importance of Products", text: "Personalized approach focused on long-term well-being." },
    { title: "Biologically Safe", text: "Products positioned with safety and health in mind." }
  ],
  metrics: [
    { label: "Formulations listed", value: `${products.length}+` },
    { label: "Years since founding", value: "11+" },
    { label: "Manufacturing offerings", value: "5" },
    { label: "Client highlights", value: "7" }
  ],
  categories: Object.entries(categoryMeta).map(([name, meta]) => ({
    name,
    image: meta.image,
    blurb: meta.blurb
  })),
  products,
  manufacturingServices,
  businessModels,
  clientHighlights,
  faqs
};

module.exports = siteData;
