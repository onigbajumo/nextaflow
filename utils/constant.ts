import { FaSpa } from "react-icons/fa";
import { RiTreeFill } from "react-icons/ri";
import { FaHandHoldingUsd } from "react-icons/fa";
import { HiMiniBuildingLibrary } from "react-icons/hi2";
import { MdSwitchAccount } from "react-icons/md";
import { TbCreditCardRefund } from "react-icons/tb";
import { LuConstruction } from "react-icons/lu";
import { MdRealEstateAgent } from "react-icons/md";
import { IoFitness } from "react-icons/io5";
import { TbDental } from "react-icons/tb";
import { RiShieldCheckFill } from "react-icons/ri";
import { VscLaw } from "react-icons/vsc";
import { MdConstruction } from "react-icons/md";
import { TbAutomation } from "react-icons/tb";
import { FaArrowsToDot } from "react-icons/fa6";
import { LiaCompressArrowsAltSolid } from "react-icons/lia";
import { FaChartLine } from "react-icons/fa6";


// about
export const beliefs = [
  "We believe growth should feel calm, not stressful.",
  "We believe technology should help you, not confuse you.",
  "We believe every business deserves a system that works quietly in the background.",
];

export const about = [
  {
    title: "Automation",
    description: "Smart Systems That Close Deals While You Sleep",
    icon: TbAutomation,
  },
  {
    title: "AI Solutions",
    description: "Intelligent Bots That Handle Customer Conversations 24/7.",
    icon: FaArrowsToDot,
  },
  {
    title: "Advertising",
    description: "Scroll-Stopping Ads That Convert into Sales",
    icon: LiaCompressArrowsAltSolid,
  },
  {
    title: "Lead Generation",
    description: "Predictable, Qualified Leads Every Week.",
    icon: FaChartLine,
  },
];

// services
// services (Features)
export const services = [
  {
    title: "CRM & PIPELINE",
    subtitle: "Know exactly where every pound is in your business, at all times",
    description: "Your full sales pipeline lives in one dashboard. See every new lead, every conversation in progress, every booked client, and every stalled deal. Nextaflow shows you exactly where money is hiding so you can move it forward.",
    outcome: "Convert more leads. Lose fewer deals.",
    image: "/images/material/CRMSales Pipeline UI.jpeg",
  },
  {
    title: "MARKETING AUTOMATION",
    subtitle: "Your sales team. Working 24 hours a day. Without salaries.",
    description: "Nexaflow's automation workflows respond to every lead behaviour automatically. Someone clicks your link → they get a message. Every touchpoint is handled without you lifting a finger.",
    outcome: "Never lose a lead to silence again.",
    image: "/images/material/workflow UI.jpeg",
  },
  {
    title: "EMAIL MARKETING",
    subtitle: "Emails that actually get opened, read, and acted on",
    description: "Most business emails shout. Nextaflow emails feel like personal letters — timed to the exact moment a customer is most likely to buy. Turn your email list into a predictable revenue stream.",
    outcome: "Emails that sell.",
    image: "/images/services11.png",
  },
  {
    title: "SOCIAL MEDIA PLANNER",
    subtitle: "Post once. Stay visible everywhere. Build trust while you sleep.",
    description: "Consistent online presence is how customers decide whether to trust you. Create your posts once and schedule them across Instagram, Facebook, and LinkedIn simultaneously.",
    outcome: "More visibility. More inbound leads.",
    image: "/images/services3.png",
  },
  {
    title: "CONVERSATIONS INBOX",
    subtitle: "Every message, one inbox. Reply faster. Win more clients.",
    description: "Leads contact you through email, SMS, WhatsApp, Instagram DMs, and Facebook Messages. Nextaflow pulls every conversation into a single inbox so you never miss a message.",
    outcome: "Speed of response = speed of revenue.",
    image: "/images/material/Conversations Inbox UI.jpeg",
  },
  {
    title: "CALENDAR & BOOKING",
    subtitle: "Fill your calendar automatically. Reduce no-shows by up to 80%.",
    description: "Let customers self-book directly into your calendar. Nextaflow automatically sends confirmation messages, 24-hour reminders, and day-of nudges. Fewer no-shows. A fuller diary.",
    outcome: "More appointments. Less admin.",
    image: "/images/material/CalendarBooking UI.jpeg",
  },
  {
    title: "FUNNELS & LANDING PAGES",
    subtitle: "Turn website visitors into paying customers on autopilot",
    description: "Build high-converting landing pages and lead capture forms without writing a single line of code. Stop letting paid traffic leave without converting.",
    outcome: "Higher conversion rates.",
    image: "/images/material/Funnel Builder UI.jpeg",
  },
  {
    title: "SMS & WHATSAPP",
    subtitle: "Reach customers where they actually read — instantly",
    description: "SMS has a 98% open rate. Nextaflow sends instant follow-ups, missed-call text-backs, appointment reminders, and payment nudges across both channels automatically.",
    outcome: "Faster lead-to-client path.",
    image: "/images/services8.png",
  },
];

// Navlink
export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

// pricing
// pricing
export const plans = [
  {
    name: "STARTER",
    subtitle: "Launch Your Growth System",
    price: "$97",
    priceNGN: "₦50,000",
    paymentLink: "https://link.nextaflow.net/payment-link/69d7997d80425dc02fbc690f",
    paymentLinkNGN: "https://link.nextaflow.net/payment-link/69ddfda8557558e89e51f8a4",
    features: [
      "Lead capture forms",
      "Unified inbox",
      "Appointment booking",
      "Basic automation",
      "Missed-call text-back",
      "Mobile app access",
      "Email & chat support",
    ],
    note: "Stop missing enquiries. Start booking clients.",
    button: "Choose Starter Plan",
  },
  {
    name: "GROWTH",
    subtitle: "Scale Faster With Smart Automation",
    price: "$197",
    priceNGN: "₦100,000",
    paymentLink: "https://link.nextaflow.net/payment-link/69d79c2480425dc02fbc6917",
    paymentLinkNGN: "https://link.nextaflow.net/payment-link/69ddfe11557558e89e51f8b4",
    features: [
      "Everything in Starter",
      "Advanced automation",
      "Follow-up sequences",
      "Funnels & landing pages",
      "Pipeline tracking",
      "WhatsApp & SMS",
      "Priority support",
    ],
    note: "Recoup your cost with just 1–2 new clients.",
    button: "Choose Growth Plan",
    isPopular: true,
  },
  {
    name: "PRO",
    subtitle: "Built for Businesses Ready to Dominate",
    price: "$297",
    priceNGN: "₦150,000",
    paymentLink: "https://link.nextaflow.net/payment-link/69d79bc53116870aaad22d74",
    paymentLinkNGN: "https://link.nextaflow.net/payment-link/69ddfe8380425dc02fbc7d11",
    features: [
      "Everything in Growth",
      "AI-powered replies",
      "Multi-channel messaging",
      "Team access & roles",
      "Advanced workflows",
      "Voice AI",
      "White-glove management",
    ],
    note: "Scale revenue without scaling your team.",
    button: "Choose Growth Plan",
  },
];

// industry
export const industries = [
  { name: "Coaches & Consultants", icon: RiTreeFill },
  { name: "Medical & Dental Clinics", icon: TbDental },
  { name: "Real Estate Agents", icon: MdRealEstateAgent },
  { name: "Law Firms", icon: VscLaw },
  { name: "Fitness Studios & Gyms", icon: IoFitness },
  { name: "Home Services & Construction", icon: LuConstruction },
  { name: "Insurance Agents", icon: RiShieldCheckFill },
  { name: "Credit & Finance", icon: FaHandHoldingUsd },
  { name: "Marketing Agencies", icon: FaArrowsToDot },
  { name: "Septic & Plumbing", icon: MdConstruction },
];

// value Comparison

export const features = [
  {
    name: "CRM & Pipeline Management",
    replaces: "HubSpot / Pipedrive",
    price: "$99/mo",
    priceNGN: "₦128,700/mo",
  },
  {
    name: "Unlimited Sales Funnels",
    replaces: "ClickFunnels / Leadpages",
    price: "$297/mo",
    priceNGN: "₦386,100/mo",
  },
  {
    name: "Website Builder",
    replaces: "WordPress / Wix",
    price: "$29/mo",
    priceNGN: "₦37,700/mo",
  },
  {
    name: "Surveys & Forms",
    replaces: "Typeform/Jotform",
    price: "$49/mo",
    priceNGN: "₦63,700/mo",
  },
  {
    name: "Email Marketing",
    replaces: "Mailchimp / ActiveCampaign",
    price: "$99/mo",
    priceNGN: "₦128,700/mo",
  },
  {
    name: "2-Way SMS Marketing",
    replaces: "Twilio / Podium",
    price: "$99/mo",
    priceNGN: "₦128,700/mo",
  },
  {
    name: "Booking & Appointments",
    replaces: "Calendly / Acuity",
    price: "$29/mo",
    priceNGN: "₦37,700/mo",
  },
  {
    name: "Workflow Automations",
    replaces: "Zapier / Make",
    price: "$169/mo",
    priceNGN: "₦219,700/mo",
  },
  {
    name: "Courses / Products",
    replaces: "Kajabi / Teachable",
    price: "$99/mo",
    priceNGN: "₦128,700/mo",
  },
  {
    name: "Call Tracking",
    replaces: "CallRail",
    price: "$49/mo",
    priceNGN: "₦63,700/mo",
  },
  {
    name: "Reputation Management",
    replaces: "BirdEye / Podium",
    price: "$159/mo",
    priceNGN: "₦206,700/mo",
  },
  {
    name: "Gray-Labeled Mobile App",
    replaces: "Custom Dev",
    price: "$200+/mo",
    priceNGN: "₦260,000+/mo",
  },
  {
    name: "OVERALL PRICE",
    replaces: "",
    price: "$1,612/mo",
    priceNGN: "₦2,095,600/mo",
  },
];


// privacy
export const privacy = [
  {
    title: "Information Collection",
    content: [
      "Account registration data (name, email, company information)",
      "Business and customer data you input into our platform",
      "Usage analytics and platform interaction data",
      "Communication preferences and contact information",
      "Payment and billing information",
    ],
    type: "list",
  },
  {
    title: "How We Use Your Information",
    content: [
      "Process and manage your automation workflows",
      "Provide customer support and technical assistance",
      "Send service updates and feature announcements",
      "Improve platform performance based on usage patterns",
      "Ensure platform security and prevent fraudulent activity",
    ],
    type: "list",
    description:
      "We use the information we collect to deliver and improve our Nextaflow automation platform, including CRM functionality, inbox management, automation workflows, calendar booking, and reporting features. Your data helps us:",
  },
  {
    title: "Data Collection and Use",
    description:
      "We collect information through your direct interaction with our platform. This includes data you input while using Nextaflow's CRM, automation, booking systems, and reporting features. We also collect technical information about how you use our platform to continuously improve your experience and ensure optimal performance.",
  },
  {
    title: "Data Protection and Security",
    description:
      "Your data security is paramount to us. Nextaflow implements industry-leading encryption and security protocols to protect your business information, customer data, and automation workflows.",
    type: "list",
    paragraph:
      "We use SSL/TLS encryption for data transmission, secure database storage, and regular security audits. Your sensitive business information, customer contacts, and automation configurations are protected with enterprise-grade security measures. Access to your data is restricted to authorized personnel only and monitored continuously.",
  },
  {
    title: "Data Retention and Deletion",
    content: [
      "Data is encrypted and securely stored on our servers",
      "Automatic backups are maintained for business continuity",
      "Access logs are monitored for unauthorized attempts",
      "Regular security audits ensure compliance with data protection standards",
    ],
    type: "list",
    description:
      "We retain your data for as long as necessary to provide our services and maintain your account. You have the right to request deletion of your data at any time. Upon request, we will delete your personal information within 30 days, except where we're required to retain it for legal or compliance purposes.",
  },
  {
    title: "Third-Party Integrations",
    description:
      "Nextaflow integrates with various third-party services to enhance your automation capabilities. When you connect integrations such as payment processors, email providers, or communication platforms, you authorize us to share necessary data with these partners. We ensure all third-party partners maintain similar data protection standards. You can disconnect any integration at any time through your account settings.",
  },
  {
    title: "Your Privacy Rights",
    description:
      "You have the right to access, modify, or request deletion of your personal data. To exercise these rights, contact our privacy team at info@edoubleone.net. We will respond to legitimate requests within 30 days. You can also manage your communication preferences and update your information directly through your Nextaflow account dashboard.",
  },
];


// security
 export const security = [
   {
     title: "Security Infrastructure",
     description:
       "NextaFlow maintains a comprehensive security infrastructure designed to protect your business data, customer information, and automation workflows. Our security framework includes:",
     list: [
       "Enterprise-grade SSL/TLS encryption for all data transmission",
       "Multi-layer security architecture with firewalls and intrusion detection",
       "Role-based access control (RBAC) for platform administration",
       "Regular vulnerability assessments and penetration testing",
       "ISO 27001 compliant security management systems",
     ],
   },
   {
     title: "Data Encryption and Storage",
     description:
       "All data transmitted to and from the Nextaflow platform is encrypted using industry-standard TLS 1.2 or higher. Sensitive information such as customer data, authentication credentials, and automation configurations are encrypted at rest using AES-256 encryption. Our database infrastructure is hosted on secure, monitored servers with redundant backup systems.",
   },
   {
     title: "Access Control and Authentication",
     description:
       "NextaFlow implements strong authentication mechanisms including password requirements, two-factor authentication (2FA), and session management. All user access is logged and monitored. Administrative access is restricted to authorized personnel only and requires multi-factor authentication. API keys and tokens are encrypted and regularly rotated.",
   },
   {
     title: "Incident Response and Monitoring",
     description:
       "We maintain a 24/7 security monitoring system that detects and responds to potential security threats. Our incident response team follows established protocols to address any security concerns promptly.",
     paragraph:
       "In the event of a security incident affecting user data, we will notify affected users within 48 hours. We maintain detailed incident logs and conduct thorough post-incident reviews to prevent future occurrences.",
   },
   {
     title: "Compliance and Certifications",
     description:
       "Nextaflow complies with major data protection regulations including GDPR, CCPA, and other applicable privacy laws. Our platform undergoes regular compliance audits and maintains certifications in data security standards. We work with third-party security auditors to ensure continuous compliance.",
     list: [
       "Regular security training for all team members",
       "Mandatory security updates and patch management",
       "Third-party security assessments and audits",
       "Disaster recovery and business continuity planning",
     ],
   },
   {
     title: "Third-Party Security",
     description:
       "All third-party integrations connected to Nextaflow are vetted for security compliance. We ensure partners maintain equivalent security standards. Integration authentication is secured through OAuth 2.0 and API key management. Users maintain full control over connected integrations and can revoke access at any time.",
   },
   {
     title: "Reporting Security Vulnerabilities",
     description:
       "If you discover a security vulnerability in Nextaflow, please report it responsibly to security@edoubleone.net. We appreciate your help in keeping our platform secure and will acknowledge receipt of your report within 24 hours.",
   },
 ];

// terms-of-service
 export const terms = [
   {
     title: "Service Description",
     content: [
       'Nextaflow is a comprehensive business automation and customer relationship management (CRM) platform. Our services include CRM functionality, conversation management across multiple channels, marketing automation, calendar booking, funnel creation, mobile applications, and business analytics. We provide these services on an "as-is" basis to help small businesses automate their operations and scale their customer acquisition.',
     ],
   },
   {
     title: "User Accounts and Responsibilities",
     content: [
       "When you create a Nextaflow account, you agree to provide accurate information and maintain the confidentiality of your login credentials. You are responsible for all activities that occur under your account. You must notify us immediately of any unauthorized access. Users must comply with all applicable laws and regulations when using our platform, particularly regarding customer communication and data handling.",
     ],
   },
   {
     title: "Acceptable Use Policy",
     content: [
       "Users agree not to use Nextaflow for illegal purposes, spam, harassment, or violation of others' rights. You may not attempt to gain unauthorized access to the platform or circumvent security measures. Prohibited activities include phishing, malware distribution, and automated scraping. Violation of these terms may result in account suspension or termination.",
     ],
   },
   {
     title: "Intellectual Property Rights",
     content: [
       "Nextaflow and all its contents, features, and functionality are owned by Edoubleone and protected by copyright, trademark, and other intellectual property laws. Your use of our platform does not grant you ownership of any intellectual property rights in Nextaflow or its content. You retain all rights to customer data and content you create within the platform.",
     ],
   },
   {
     title: "Limitation of Liability",
     content: [
       "To the fullest extent permitted by law, Nextaflow and Edoubleone shall not be liable for any indirect, incidental, special, consequential, or punitive damages. Our total liability is limited to the amount you paid for our services in the past 12 months. Some jurisdictions do not allow limitation of liability, so this may not apply to you.",
       "We strive for 99.5% platform uptime but do not guarantee uninterrupted service",
       "We are not liable for data loss caused by user error or third-party integrations",
       "Users accept responsibility for compliance with applicable laws",
       "We reserve the right to modify or discontinue services with notice",
     ],
   },
   {
     title: "Payment Terms and Cancellation",
     content: [
       "Subscription fees are billed according to your selected plan. Cancellation can be made anytime through your account settings. Upon cancellation, you retain access until the end of your billing period. Data retention after cancellation follows our Privacy Policy. We do not provide refunds for partial months unless cancellation is due to service failure on our part.",
     ],
   },
   {
     title: "Modifications to Terms",
     content: [
       "Nextaflow reserves the right to modify these terms at any time. We will provide notice of significant changes via email or platform announcement. Your continued use of Nextaflow after modifications constitutes acceptance of updated terms. For questions about these terms, contact us at info@edoubleone.net.",
     ],
   },
 ];
