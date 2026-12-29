const whatsappInquiry =
  "Hi FixNCode! I'm interested in your services. What details do you need from me to prepare a quote?";

export const workshopPin = { latitude: -13.99826389, longitude: 33.78084722 };

export const company = {
  name: "FixNCode Innovations",
  tagline: "Survey equipment repairs and calibration",
  description:
    "FixNCode is a software development company that specializes in creating innovative solutions for businesses. We offer web development, mobile apps, IT consulting, survey equipment repairs, graphic design, and more.",
  location: "Behind Simama Hotel, next to the National Library, Lilongwe, Malawi",
  mapUrl: `https://www.google.com/maps/dir/?api=1&destination=${workshopPin.latitude},${workshopPin.longitude}`,
  phone: "+265-993-698-100",
  phoneRaw: "265993698100",
  email: "fixncodeinnovations@gmail.com",
  hours: {
    weekdays: "Monday - Friday: 7:00 AM - 4:00 PM",
    weekends: "Weekends: Closed",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/fixncode-innovations/",
    instagram: "https://www.instagram.com/fixncode_innovations?igsh=MjBiMnVwazhzY2l3",
    twitter: "https://twitter.com/FixNcodeMW",
    facebook: "https://www.facebook.com/fixncodeinnovations",
    whatsapp: `https://wa.me/265993698100?text=${encodeURIComponent(whatsappInquiry)}`,
  },
  web3formsKey: "64afc427-a49f-4b99-81af-8887142ff7c2",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Team", href: "/meet-our-team" },
  { label: "Contact", href: "/#contact" },
];

export const solutionsMenu = [
  {
    title: "Software Development",
    href: "/services/software",
    items: [
      { name: "Web Development", desc: "Modern, scalable websites and web applications.", href: "/services/software" },
      { name: "Mobile Apps", desc: "Cross-platform and native apps for iOS and Android.", href: "/services/software" },
      { name: "Cloud Solutions", desc: "Cloud migration, hosting, and scalable infrastructure.", href: "/services/software" },
    ],
  },
  {
    title: "Engineering & Repair",
    href: "/services/hardware",
    items: [
      { name: "Survey Equipment Repairs", desc: "Total station, GPS, and level diagnostics.", href: "/services/survey-equipment" },
      { name: "Hardware & IT Support", desc: "Laptop, phone, and device repair.", href: "/services/hardware" },
      { name: "NSSC Automotive", desc: "ECU remapping and automotive services.", href: "/services/automotive" },
    ],
  },
  {
    title: "Design & Strategy",
    href: "/services/graphic-design",
    items: [
      { name: "Graphic Design", desc: "Branding, marketing materials, and print design.", href: "/services/graphic-design" },
      { name: "UI/UX Design", desc: "User-centered design for websites and mobile apps.", href: "/services/graphic-design" },
      { name: "IT Consulting", desc: "Expert guidance for technology decisions.", href: "/services/software" },
    ],
  },
];

export const aboutHighlights = [
  "Innovation-led engineering and software delivery",
  "Reliable execution from concept to deployment",
  "Cross-industry expertise with scalable solutions",
  "Long-term support and strategic partnerships",
];

export const servicePillars = [
  {
    title: "Custom software development",
    description: "Web apps, mobile apps, APIs, and cloud platforms built for your business goals.",
  },
  {
    title: "Survey & hardware expertise",
    description: "Professional survey equipment repairs, diagnostics, and IT hardware support.",
  },
  {
    title: "Design & automation",
    description: "Graphic design, UI/UX, AI solutions, and DevOps for smarter operations.",
  },
];

export const services = [
  { title: "Web Development", description: "Modern, scalable websites and web apps using the latest technologies." },
  { title: "Mobile App Development", description: "Cross-platform and native mobile apps for iOS and Android." },
  { title: "NSSC Automotive", description: "Professional car services including ECU remapping and advanced maintenance." },
  { title: "Graphic Design", description: "Creative designs using Photoshop, Illustrator, and Figma for branding and marketing." },
  { title: "UI/UX Design", description: "User-centered design for delightful and effective digital experiences." },
  { title: "Cloud Solutions", description: "Cloud migration, hosting, and scalable infrastructure for your business." },
  { title: "E-commerce Development", description: "Custom online stores and payment solutions to grow your business." },
  { title: "API Development", description: "Robust and secure APIs for seamless integrations and automation." },
  { title: "DevOps & Automation", description: "CI/CD, infrastructure as code, and workflow automation for efficiency." },
  { title: "QA & Testing", description: "Manual and automated testing to ensure quality and reliability." },
  { title: "IT Consulting", description: "Expert advice to help you make the best technology decisions." },
  { title: "AI & Machine Learning", description: "Intelligent solutions powered by artificial intelligence and data science." },
];

export const stats = [
  { id: "services", eyebrow: "Service breadth", label: "Services offered", value: "12+", description: "End-to-end digital and engineering solutions" },
  { id: "projects", eyebrow: "Project delivery", label: "Projects", value: "7+", description: "Delivered platforms and client solutions" },
  { id: "team", eyebrow: "Expert team", label: "Specialists", value: "5", description: "Developers, engineers, and IT professionals" },
  { id: "location", eyebrow: "Based in Malawi", label: "Headquarters", value: "LW", description: "Behind Simama Hotel, next to the National Library, Lilongwe" },
  { id: "platforms", eyebrow: "Live platforms", label: "Deployments", value: "3", description: "Production websites and survey tools online" },
  { id: "support", eyebrow: "Client commitment", label: "Support", value: "100%", description: "Dedicated follow-through on every engagement" },
];

export const projects = [
  {
    title: "MCS SurveyPro",
    description: "A comprehensive survey management system for data collection and analysis with advanced reporting features.",
    image: "/assets-placeholder",
    imageKey: "survey_pro",
    progress: 100,
    status: "Completed",
    tools: ["React", "Node.js", "MongoDB", "Express", "Chart.js"],
    siteUrl: "https://www.mcssurveytool.org/",
    screenshotOnly: true,
  },
  {
    title: "FixNCode",
    description: "Our official company website, showcasing our services, projects, and team with a modern, responsive design.",
    imageKey: "website",
    progress: 100,
    status: "Completed",
    tools: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
    siteUrl: "https://www.fixncodeinnovations.com",
    localPath: "/",
  },
  {
    title: "MCS Geospatial Consultants",
    description: "Professional geospatial consulting services with advanced mapping and spatial analysis capabilities.",
    imageKey: "MCS",
    progress: 100,
    status: "Completed",
    tools: ["React", "Node.js", "PostgreSQL", "GIS Tools", "Mapping APIs"],
    siteUrl: "https://mcsgscmw.online/",
    screenshotOnly: true,
  },
  {
    title: "Mobile Banking App",
    description: "A cross-platform app for seamless banking and money transfers.",
    progress: 80,
    status: "In Progress",
    tools: ["React Native", "Firebase", "TypeScript", "Redux Toolkit"],
    siteUrl: "#",
  },
  {
    title: "AI Chatbot",
    description: "An intelligent chatbot for customer support and automation.",
    progress: 75,
    status: "In Progress",
    tools: ["Python", "TensorFlow", "NLP", "FastAPI", "WebSocket"],
    siteUrl: "#",
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time analytics and reporting dashboard for business intelligence.",
    progress: 90,
    status: "In Progress",
    tools: ["React", "D3.js", "Node.js", "MongoDB", "Socket.io"],
    siteUrl: "#",
  },
  {
    title: "Healthcare Management System",
    description: "Comprehensive healthcare management solution for clinics and hospitals.",
    progress: 60,
    status: "In Progress",
    tools: ["React", "Node.js", "PostgreSQL", "HIPAA Compliance", "Telemedicine"],
    siteUrl: "#",
  },
];

export const repairGallery = [
  "https://placehold.co/600x400?text=Repair+1",
  "https://placehold.co/600x400?text=Repair+2",
  "https://placehold.co/600x400?text=Repair+3",
  "https://placehold.co/600x400?text=Repair+4"
];

export const repairCategories = [
  {
    title: "Total Station & Theodolite Repairs",
    details: ["Angle and distance faults", "Tribrach and optical alignment", "Display and keypad servicing"],
  },
  {
    title: "GPS / GNSS Receiver Repairs",
    details: ["Signal and antenna issues", "Battery and charging systems", "Port and communication faults"],
  },
  {
    title: "Auto Level & Digital Level Repairs",
    details: ["Compensator correction", "Bubble and optical calibration", "Casing and focus mechanism fixes"],
  },
  {
    title: "Accessories & Power Systems",
    details: ["Controller and data collector repair", "Charger and battery pack replacement", "Cable and connector restoration"],
  },
];

export const allRepairsCovered = [
  "Diagnostics and fault tracing",
  "Mechanical and electronic board repairs",
  "Precision calibration and testing",
  "Firmware update and software setup",
  "Preventive servicing and cleaning",
  "Spare parts replacement and quality checks",
];

export const graphicDesignServices = [
  {
    title: "Brand Identity Design",
    description: "Complete brand identity packages including logos, color schemes, and brand guidelines.",
    tools: ["Adobe Illustrator", "Photoshop", "Figma"],
    features: ["Logo Design", "Brand Guidelines", "Color Palettes", "Typography"],
  },
  {
    title: "Digital Marketing Materials",
    description: "Eye-catching designs for social media, websites, and digital advertising campaigns.",
    tools: ["Photoshop", "Figma", "Canva"],
    features: ["Social Media Graphics", "Banner Ads", "Email Templates", "Web Graphics"],
  },
  {
    title: "Print Design",
    description: "Professional print materials including business cards, brochures, and promotional materials.",
    tools: ["Adobe Illustrator", "InDesign", "Photoshop"],
    features: ["Business Cards", "Brochures", "Flyers", "Posters"],
  },
  {
    title: "UI/UX Design",
    description: "User interface and user experience design for websites and mobile applications.",
    tools: ["Figma", "Adobe XD", "Sketch"],
    features: ["Wireframes", "Prototypes", "User Flows", "Design Systems"],
  },
];

export const serviceInquiries = {
  software: "Hi FixNCode! I'd like a quote for software development. What project details should I share?",
  hardware: "Hi FixNCode! I need hardware or IT support. What information about my device and the issue would help you estimate the cost?",
  "survey-repairs": "Hi FixNCode! I need help with a survey instrument. Can I send the model and photos for a repair or calibration estimate?",
  "graphic-design": "Hi FixNCode! I'd like a graphic design quote. What should I include in my design brief?",
  automotive: "Hi FixNCode! I'm interested in NSSC Automotive services. What vehicle details do you need for a quote?",
  "web-development": "Hi FixNCode! I'd like a quote for a website. What details do you need to estimate the cost and timeline?",
  "mobile-apps": "Hi FixNCode! I'd like to build a mobile app. Can we discuss the features, platforms and development costs?",
  "cloud-solutions": "Hi FixNCode! I need help with cloud hosting or migration. What details about my current setup should I share?",
  "it-consulting": "Hi FixNCode! I'd like to arrange an IT consultation. When are you available and what are your rates?",
  "ai-ml": "Hi FixNCode! I'd like to explore an AI or machine learning project. Can we discuss my goals and the data I'll need?",
};

export const contactServiceOptions = [
  { value: "survey-repairs", label: "Survey repairs & calibration" },
  { value: "software", label: "Software Development" },
  { value: "hardware", label: "Hardware & IT Support" },
  { value: "web-development", label: "Web Development" },
  { value: "mobile-apps", label: "Mobile Apps" },
  { value: "automotive", label: "NSSC Automotive" },
  { value: "graphic-design", label: "Graphic Design" },
  { value: "cloud-solutions", label: "Cloud Solutions" },
  { value: "it-consulting", label: "IT Consulting" },
  { value: "ai-ml", label: "AI & Machine Learning" },
];

export const footerServices = [
  { label: "Software Development", href: "/services/software" },
  { label: "Hardware & IT Support", href: "/services/hardware" },
  { label: "Survey Equipment", href: "/services/survey-equipment" },
  { label: "Graphic Design", href: "/services/graphic-design" },
  { label: "NSSC Automotive", href: "/services/automotive" },
];

export const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Team", href: "/meet-our-team" },
  { label: "Contact", href: "/#contact" },
];
