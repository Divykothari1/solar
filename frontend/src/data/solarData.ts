import { FaqItem, ProjectCaseStudy, SolutionItem } from "@/types/solar";

export const SITE_CONFIG = {
  brandName: "RAAMESHT SOLAR ENERGY",
  shortName: "RAAMESHT SOLAR",
  tagline: "CLEAN ENERGY • GREEN FUTURE • BETTER TOMORROW",
  heroSubtitle: "Let the Sun Power Your Tomorrow",
  phone: "+91 90168 91562",
  whatsappNumber: "919016891562",
  email: "info@raameshtsolar.com",
  address:
    "Shop No. B-31, Sahjanand Landmark, Ajwa Road, Near Ajwa Road Sub Post Office, Bapod, Vadodara, Gujarat 390019",
  shortLocation: "Vadodara, Gujarat, India",
  serviceCities: [
    "Vadodara",
    "Ahmedabad",
    "Surat",
    "Anand",
    "Bharuch",
    "Gandhinagar",
    "Rajkot",
    "Other Gujarat Location",
  ],
  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "Solutions", href: "#solutions" },
    { label: "Solar Calculator", href: "#calculator" },
    { label: "Work Process", href: "#how-it-works" },
    { label: "Categories", href: "#projects" },
    { label: "FAQs", href: "#faqs" },
  ],
};

export const TRUST_METRICS = [
  { label: "Based in Vadodara", value: "Local Support" },
  { label: "Site-Specific Planning", value: "Custom Layout" },
  { label: "Clear Coordination", value: "End-to-End" },
  { label: "Safety-Conscious Work", value: "Qualified Team" },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "residential",
    tabLabel: "Residential Solar",
    title: "Residential Rooftop Solar",
    subtitle: "Practical solar planning for homes, bungalows & housing societies.",
    description:
      "We help independent homeowners and apartment societies evaluate electricity usage, shadow-free roof area, and suitable rooftop capacity with clear equipment coordination and documentation guidance.",
    idealFor: ["Independent Homes & Bungalows", "Housing Societies", "Apartment Buildings"],
    highlights: [
      "Site-specific panel layout considering shade & maintenance access",
      "Guidance on PM Surya Ghar & utility documentation steps",
      "Clear explanation of scope, equipment, and warranty terms",
    ],
    specs: {
      capacityRange: "1 kW – 15 kW+",
      paybackPeriod: "Subject to Tariff & Usage",
      warranty: "Manufacturer Equipment Warranty",
      gridType: "On-Grid / Hybrid Options",
    },
    badge: "Homes & Societies",
  },
  {
    id: "commercial",
    tabLabel: "Commercial & Industrial",
    title: "Commercial & Industrial Solar",
    subtitle: "System planning for shops, offices, factories & warehouses.",
    description:
      "Engineered around your roof geometry, daytime load profile, and technical feasibility. We coordinate solar modules, compatible inverters, mounting structures, and electrical protection components.",
    idealFor: ["Shops & Showrooms", "Offices & Commercial Sites", "Factories & Warehouses"],
    highlights: [
      "Roof assessment for structural suitability & wind conditions",
      "Coordinated DC/AC cabling, isolators, surge protection & earthing",
      "Transparent quotation with proposed capacity and component list",
    ],
    specs: {
      capacityRange: "10 kW – MW Scale",
      paybackPeriod: "Evaluated Post Site Review",
      warranty: "As per Selected OEM Specs",
      gridType: "LT / HT Grid Synchronization",
    },
    badge: "C&I Solutions",
  },
  {
    id: "hybrid",
    tabLabel: "On-Grid / Off-Grid / Hybrid",
    title: "Flexible System Architecture",
    subtitle: "Discuss the right system type for your site and backup needs.",
    description:
      "Not every property needs the same architecture. We help you compare On-Grid systems for bill reduction, Hybrid setups for backup + grid export, and Off-Grid options for remote sites.",
    idealFor: ["Grid-Connected Homes", "Power-Cut Prone Areas", "Farmhouses & Remote Sites"],
    highlights: [
      "Inverter selection matched to system capacity & load type",
      "Safe inverter placement, cable routing, and earthing design",
      "Honest guidance based on actual technical conditions",
    ],
    specs: {
      capacityRange: "Custom Sized to Load",
      paybackPeriod: "Depends on Grid & Backup",
      warranty: "OEM Module & Inverter Terms",
      gridType: "On-Grid / Hybrid / Off-Grid",
    },
    badge: "Custom Options",
  },
  {
    id: "amc",
    tabLabel: "Docs & Maintenance",
    title: "Documentation & Maintenance Guidance",
    subtitle: "Transparent support from first discussion through handover.",
    description:
      "We guide you through commonly requested utility/scheme documents and provide clear handover instructions covering system operation, monitoring checks, cleaning basics, and qualified inspections.",
    idealFor: ["New Solar Applicants", "Existing Rooftop Owners", "Housing Societies"],
    highlights: [
      "Clear checklist for electricity bills, ownership & utility forms",
      "Handover briefing on daily monitoring and warranty documents",
      "Basic advice on safe panel cleaning & when to call a technician",
    ],
    specs: {
      capacityRange: "All Rooftop Sizes",
      paybackPeriod: "Protects Long-Term Output",
      warranty: "Documentation Handover Included",
      gridType: "Vadodara & Gujarat Support",
    },
    badge: "Full Guidance",
  },
];

// Exact 6-Step Process from RAAMESHT SOLAR ENERGY Business Portfolio
export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Requirement Discussion",
    description:
      "Understand your electricity usage, project goals, property type, and expected solar scope.",
    duration: "Stage 1",
  },
  {
    step: "02",
    title: "Site Review",
    description:
      "Review roof dimensions, shade patterns, access routes, structural suitability, and electrical connection.",
    duration: "Stage 2",
  },
  {
    step: "03",
    title: "System Proposal",
    description:
      "Prepare a proposed capacity, panel layout, transparent component list, and clear quotation.",
    duration: "Stage 3",
  },
  {
    step: "04",
    title: "Documentation & Coordination",
    description:
      "Identify applicable utility, scheme, and documentation requirements for smooth coordination.",
    duration: "Stage 4",
  },
  {
    step: "05",
    title: "Installation & Testing",
    description:
      "Coordinate safe installation, electrical protection checks, and system testing by qualified personnel.",
    duration: "Stage 5",
  },
  {
    step: "06",
    title: "Handover & Maintenance",
    description:
      "Explain system operation, monitoring, warranty documents, and basic care for long-term performance.",
    duration: "Stage 6",
  },
];

// Illustrative Project Categories ready to swap with verified owner photos
export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "proj-1",
    title: "Residential Bungalow Rooftop Setup",
    category: "residential",
    location: "Vadodara, Gujarat (Illustrative)",
    capacityLabel: "3 kW – 10 kW Range",
    annualSavingsLabel: "High Bill Offset",
    co2OffsetLabel: "Clean Home Power",
    imageUrl:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80",
    testimonial: {
      quote:
        "Ideal for independent homes and bungalows looking to utilize shadow-free terrace space with neat structure planning and easy maintenance access.",
      author: "RAAMESHT SOLAR ENERGY",
      role: "Residential Rooftop Category",
    },
  },
  {
    id: "proj-2",
    title: "Industrial Factory & Warehouse Roof",
    category: "industrial",
    location: "GIDC & Industrial Belts (Illustrative)",
    capacityLabel: "50 kW – MW Scale",
    annualSavingsLabel: "Daytime Load Reduction",
    co2OffsetLabel: "Green Operations",
    imageUrl:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
    testimonial: {
      quote:
        "Planned around industrial roof geometry, wind conditions, and electrical protection standards to evaluate long-term factory power costs.",
      author: "RAAMESHT SOLAR ENERGY",
      role: "Industrial Solar Category",
    },
  },
  {
    id: "proj-3",
    title: "Commercial Offices, Shops & Societies",
    category: "commercial",
    location: "Vadodara & Nearby Cities (Illustrative)",
    capacityLabel: "10 kW – 50 kW Range",
    annualSavingsLabel: "Lower Daytime Tariffs",
    co2OffsetLabel: "Sustainable Business",
    imageUrl:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1000&q=80",
    testimonial: {
      quote:
        "Tailored for shops, commercial buildings, and housing societies to generate on-site power during peak daytime business hours.",
      author: "RAAMESHT SOLAR ENERGY",
      role: "Commercial Solar Category",
    },
  },
  {
    id: "proj-4",
    title: "Hybrid & Backup-Ready Rooftop",
    category: "residential",
    location: "Gujarat Region (Illustrative)",
    capacityLabel: "3 kW – 15 kW Hybrid",
    annualSavingsLabel: "Solar + Backup Ready",
    co2OffsetLabel: "Reliable Clean Energy",
    imageUrl:
      "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1000&q=80",
    testimonial: {
      quote:
        "Combines solar generation with compatible hybrid inverter architecture for properties that require both savings and power continuity.",
      author: "RAAMESHT SOLAR ENERGY",
      role: "Hybrid System Category",
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Planning",
    question: "How do you decide the right solar system capacity for my roof?",
    answer:
      "We start with a requirement discussion around your electricity bills and follow it up with a site review. Final panel count, system capacity, structure design, and electrical configuration are confirmed after assessing usable roof space, shade, and electrical connection.",
  },
  {
    id: "faq-2",
    category: "Documentation",
    question: "What documents are commonly needed to get started?",
    answer:
      "Depending on the project type and applicable scheme, customers are typically asked for recent electricity-bill details, property/site information, identity or ownership documents, photographs, and utility application details. Exact requirements vary by authority and project.",
  },
  {
    id: "faq-3",
    category: "Systems",
    question: "Should I choose an On-Grid, Off-Grid, or Hybrid solar system?",
    answer:
      "On-Grid systems are most popular for reducing monthly electricity bills where grid power is reliable. Hybrid systems add battery backup for areas with outages, while Off-Grid suits remote sites. We help you choose based on your goals and technical conditions.",
  },
  {
    id: "faq-4",
    category: "Savings",
    question: "Are the calculator savings and subsidy figures guaranteed?",
    answer:
      "The online calculator provides a helpful initial estimate. Actual output, savings, approvals, subsidy eligibility, and warranty coverage depend on system size, shading, tariffs, site conditions, and current official requirements—all of which are confirmed during your proposal stage.",
  },
  {
    id: "faq-5",
    category: "Maintenance",
    question: "What happens after installation is completed?",
    answer:
      "During handover, we explain system operation, how to monitor performance, your equipment warranty documents, and basic care—including safe panel cleaning advice and when to request a qualified inspection.",
  },
];