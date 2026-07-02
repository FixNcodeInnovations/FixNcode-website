export const servicePages = {
  software: {
    slug: "software",
    title: "Software Development",
    eyebrow: "Software services",
    headline: "Custom software built for scale",
    description:
      "From web platforms to mobile apps and cloud infrastructure — we engineer reliable software that helps businesses digitize operations and grow with confidence.",
    heroImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
    offerings: [
      { title: "Web Development", description: "Modern, scalable websites and web apps using React, Next.js, and Node.js." },
      { title: "Mobile App Development", description: "Cross-platform and native apps for iOS and Android with React Native and Kotlin." },
      { title: "Cloud Solutions", description: "Cloud migration, hosting, and scalable infrastructure for your business." },
      { title: "API Development", description: "Robust and secure APIs for seamless integrations and automation." },
      { title: "E-commerce Development", description: "Custom online stores and payment solutions to grow your business." },
      { title: "DevOps & Automation", description: "CI/CD, infrastructure as code, and workflow automation for efficiency." },
      { title: "QA & Testing", description: "Manual and automated testing to ensure quality and reliability." },
      { title: "AI & Machine Learning", description: "Intelligent solutions powered by artificial intelligence and data science." },
      { title: "IT Consulting", description: "Expert advice to help you make the best technology decisions." },
    ],
    highlights: [
      "End-to-end delivery from discovery to deployment",
      "Modern stacks: React, Next.js, Node.js, Python",
      "Secure, scalable architecture for enterprise growth",
    ],
  },
  hardware: {
    slug: "hardware",
    title: "Hardware & IT Support",
    eyebrow: "Hardware services",
    headline: "Expert repair and IT support",
    description:
      "Professional diagnostics, repair, and maintenance for laptops, phones, and critical devices — keeping your team productive with fast turnaround and warranty support.",
    heroImage: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop",
    offerings: [
      { title: "Laptop Repair", description: "Screen, keyboard, battery, and motherboard repairs for all major brands." },
      { title: "Phone & Gadget Repair", description: "Screen replacement, battery service, and component-level fixes." },
      { title: "Hardware Maintenance", description: "Preventive servicing, cleaning, and performance upgrades." },
      { title: "Device Diagnostics", description: "Thorough fault tracing and accurate repair estimates." },
      { title: "Data Recovery", description: "Recovery solutions for damaged drives and corrupted systems." },
      { title: "IT Support", description: "On-site and remote support for business networks and workstations." },
      { title: "Component Replacement", description: "Quality parts sourcing and professional installation." },
      { title: "Software Troubleshooting", description: "OS issues, driver conflicts, and system optimization." },
    ],
    highlights: [
      "Certified technicians with fast turnaround",
      "Warranty support on completed repairs",
      "Business and personal device servicing",
    ],
  },
  "survey-equipment": {
    slug: "survey-equipment",
    title: "Survey Equipment Repairs",
    eyebrow: "Specialized engineering",
    headline: "Precision survey equipment restoration",
    description:
      "Complete survey equipment repair services with professional diagnostics, calibration, and restoration for total stations, GPS receivers, levels, and field accessories.",
    heroImage: "https://images.unsplash.com/photo-1503387762-11a0fcfbd307?q=80&w=1932&auto=format&fit=crop",
    gallery: ["https://placehold.co/600x400?text=Repair+1", "https://placehold.co/600x400?text=Repair+2", "https://placehold.co/600x400?text=Repair+3", "https://placehold.co/600x400?text=Repair+4"],
    offerings: [
      { title: "Total Station & Theodolite Repairs", description: "Angle and distance faults, tribrach alignment, display and keypad servicing." },
      { title: "GPS / GNSS Receiver Repairs", description: "Signal and antenna issues, battery systems, port and communication faults." },
      { title: "Auto Level & Digital Level Repairs", description: "Compensator correction, bubble calibration, casing and focus mechanism fixes." },
      { title: "Accessories & Power Systems", description: "Controller repair, charger replacement, cable and connector restoration." },
    ],
    highlights: [
      "Diagnostics and fault tracing",
      "Precision calibration and testing",
      "Firmware update and software setup",
      "Preventive servicing and spare parts replacement",
    ],
  },
  "graphic-design": {
    slug: "graphic-design",
    title: "Graphic Design",
    eyebrow: "Creative services",
    headline: "Design that elevates your brand",
    description:
      "Creative designs using Photoshop, Illustrator, and Figma — from brand identity to digital marketing materials and UI/UX for web and mobile.",
    heroImage: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    offerings: [
      { title: "Brand Identity Design", description: "Logos, color schemes, brand guidelines, and typography systems." },
      { title: "Digital Marketing Materials", description: "Social media graphics, banner ads, email templates, and web graphics." },
      { title: "Print Design", description: "Business cards, brochures, flyers, and promotional posters." },
      { title: "UI/UX Design", description: "Wireframes, prototypes, user flows, and design systems for apps and websites." },
    ],
    highlights: [
      "Adobe Creative Suite & Figma expertise",
      "Brand-consistent deliverables across channels",
      "User-centered design for digital products",
    ],
  },
  automotive: {
    slug: "automotive",
    title: "NSSC Automotive",
    eyebrow: "Automotive services",
    headline: "Professional automotive solutions",
    description:
      "NSSC Automotive delivers ECU remapping, basic and advanced maintenance, and performance tuning — professional car services for optimal vehicle performance.",
    heroImage: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop",
    offerings: [
      { title: "ECU Remapping", description: "Performance tuning and fuel efficiency optimization through ECU calibration." },
      { title: "Basic Maintenance", description: "Oil changes, filter replacements, and routine vehicle servicing." },
      { title: "Advanced Maintenance", description: "Complex diagnostics, engine tuning, and system overhauls." },
      { title: "Performance Upgrades", description: "Hardware and software upgrades for enhanced driving performance." },
    ],
    highlights: [
      "Certified automotive technicians",
      "Modern diagnostic equipment",
      "Reliable turnaround and quality assurance",
    ],
  },
};

export const serviceNavItems = [
  { label: "Software", href: "/services/software" },
  { label: "Hardware", href: "/services/hardware" },
  { label: "Survey Equipment", href: "/services/survey-equipment" },
  { label: "Graphic Design", href: "/services/graphic-design" },
  { label: "Automotive", href: "/services/automotive" },
];

export const keyCapabilities = [
  { title: "Enterprise security", description: "Robust protection and compliance for critical systems.", icon: "shield" },
  { title: "AI automation", description: "Accelerate operations with intelligent automation.", icon: "sparkle" },
  { title: "Cloud scalability", description: "Scale seamlessly to match business growth.", icon: "cloud" },
  { title: "Custom integrations", description: "Connect platforms for unified workflows.", icon: "link" },
  { title: "Expert consulting", description: "Strategic IT guidance for transformation.", icon: "consult" },
  { title: "Continuous support", description: "Reliable assistance for peak performance.", icon: "support" },
];

export const homepageServices = [
  {
    title: "Custom software development",
    description: "Tailored applications engineered for complex enterprise needs.",
    href: "/services/software",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
    span: "text",
  },
  {
    title: "AI and cloud solutions",
    description: "Optimize, quantify, and scale with intelligent cloud technology.",
    href: "/services/software",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    span: "image-top",
  },
  {
    title: "Cybersecurity and IT consulting",
    description: "Resilient defense systems with expert advisory and guidance.",
    href: "/services/software",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    span: "image-bottom",
  },
  {
    title: "Hardware & device repair",
    description: "Professional laptop, phone, and gadget repair with fast turnaround.",
    href: "/services/hardware",
    image: "https://placehold.co/600x400?text=Hardware+Repair",
    span: "large",
  },
  {
    title: "Survey equipment repairs",
    description: "Precision calibration and restoration for field survey devices.",
    href: "/services/survey-equipment",
    image: "https://placehold.co/600x400?text=Survey+Repair",
    span: "wide",
  },
  {
    title: "Graphic design & branding",
    description: "Brand identity, marketing materials, and UI/UX design.",
    href: "/services/graphic-design",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    span: "text",
  },
];

export const faqs = [
  {
    question: "What services does FixNCode Innovations offer?",
    answer: "We offer software development, hardware repair, survey equipment restoration, graphic design, automotive services, cloud solutions, and IT consulting — all from our base in Lilongwe, Malawi.",
  },
  {
    question: "How do I get started on a project?",
    answer: "Contact us via the form on this site, email fixncodeinnovations@gmail.com, or call +265-993-698-100. We respond within one business day.",
  },
  {
    question: "Do you repair survey equipment on-site?",
    answer: "Yes. We provide complete diagnostics, calibration, and repair for total stations, GPS/GNSS receivers, levels, and accessories.",
  },
  {
    question: "What technologies do you use for software projects?",
    answer: "We work with React, Next.js, Node.js, React Native, Python, MongoDB, PostgreSQL, and modern cloud platforms depending on project requirements.",
  },
  {
    question: "Where are you located?",
    answer: "We are based in Lilongwe, Airwing, Malawi, and serve clients nationwide and internationally for software projects.",
  },
];

export const testimonialPeople = [
  { name: "Sydney Chilundu", role: "CEO / Lead Developer", imageKey: "Sydney" },
  { name: "Edward Mangulenje", role: "CTO / Senior Developer", imageKey: "Eddie" },
  { name: "Fahad Daud", role: "IT Specialist", imageKey: "Fahad" },
];
