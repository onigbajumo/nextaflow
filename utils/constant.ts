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
export const services = [
  {
    title: "CRM & PIPELINE",
    subtitle: "Know Who Your Customers Are and What They Need",
    description:
      "Nexaflow keeps all your customer details in one place. You can see:",
    items: [
      "New leads",
      "Ongoing conversations",
      "Booked clients",
      "Follow-ups",
    ],
    paragraph: "Nothing gets lost. Nothing is forgotten.",
    image: "/images/services7.png",
  },
  {
    title: "CONVERSATIONS (INBOX)",
    subtitle: "One Inbox for All Your Messages",
    description:
      "Nexaflow brings your messages together. Email, SMS, WhatsApp, Instagram, and Facebook all in one inbox.",
    paragraph: "Reply faster. Look professional. Never miss a lead again.",
    image: "/images/services3.png",
  },
  {
    title: "AUTOMATION",
    subtitle: "Let Nexaflow Work for You",
    description:
      "Nexaflow sends messages automatically at the right time. It can:",
    items: [
      "Welcome new leads",
      "Follow up when people don’t reply",
      "Send reminders",
      "Answer simple questions",
    ],
    paragraph: "Your business keeps running even when you’re busy.",
    image: "/images/services8.png",
  },
  {
    title: "CALENDAR & BOOKING",
    subtitle: "Let Customers Book for Themselves",
    description:
      "Nexaflow makes booking easy. Customers choose a time, and Nexaflow sends reminders automatically.",
    paragraph: "You stay in control. Fewer no-shows. Less back and forth.",
    image: "/images/services4.png",
  },
  {
    title: "FUNNELS, FORMS & PAGES",
    subtitle: "Turn Visitors Into Customers",
    description:
      "Nexaflow helps you guide people step by step — from interest to message to booking.",
    paragraph: "Simple pages. Clear forms. Better results.",
    image: "/images/services9.png",
  },
  {
    title: "MOBILE APP",
    subtitle: "Run Your Business From Anywhere",
    description: "Nexaflow works on your phone.",
    items: ["Check messages", "See bookings", "Track leads"],
    paragraph: "Your business stays with you wherever you go.",
    image: "/images/services11.png",
  },
  {
    title: "REPORTING & TRACKING",
    subtitle: "See What’s Working",
    description:
      "Nexaflow shows you what’s happening in your business. You can see:",
    items: ["New leads", "Messages sent", "Appointments booked"],
    paragraph: "No guessing. Just clarity.",
    image: "/images/services6.png",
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
export const plans = [
  {
    name: "STARTER",
    subtitle: "Best for new and small businesses",
    price: "$97",
    features: [
      "Lead capture forms",
      "One inbox for messages",
      "Appointment booking",
      "Basic automation",
      "Mobile app access",
      "Email & chat support",
    ],
    note: "Perfect if you are just getting started.",
    button: "Start With Starter",
  },
  {
    name: "GROWTH",
    subtitle: "Best for growing businesses",
    price: "$197",
    features: [
      "Advanced automation",
      "Follow-up sequences",
      "Funnels & landing pages",
      "Pipeline and lead tracking",
      "Reporting and insights",
      "Priority support",
    ],
    note: "Best choice for steady growth.",
    button: "Choose Growth Plan",
  },
  {
    name: "PRO",
    subtitle: "Best for serious growth and teams",
    price: "$297",
    features: [
      "AI-powered replies",
      "Multi-channel messaging",
      "Team access & roles",
      "Advanced workflows",
      "Custom setup support",
    ],
    note: "Built for businesses ready to scale.",
    button: "Go Pro With Nexaflow",
  },
];

// industry
export const industries = [
  { name: "Med Spas", icon: FaSpa },
  { name: "Tree Services", icon: RiTreeFill },
  { name: "Loan Officers", icon: FaHandHoldingUsd },
  { name: "Funding", icon: HiMiniBuildingLibrary },
  { name: "Accounting", icon: MdSwitchAccount },
  { name: "Credit Repair", icon: TbCreditCardRefund },
  { name: "Construction", icon: LuConstruction },
  { name: "Real Estate", icon: MdRealEstateAgent },
  { name: "Fitness & Gym", icon: IoFitness },
  { name: "Dental", icon: TbDental },
  { name: "Insurance", icon: RiShieldCheckFill },
  { name: "Law Firms", icon: VscLaw },
  { name: "Septic & Plumbing", icon: MdConstruction },
];

// value Comparison

export const features = [
  {
    name: "CRM & Pipeline Management",
    replaces: "HubSpot / Pipedrive",
    price: "$99/mo",
  },
  {
    name: "Unlimited Sales Funnels",
    replaces: "ClickFunnels / Leadpages",
    price: "$297/mo",
  },
  {
    name: "Website Builder",
    replaces: "WordPress / Wix",
    price: "$29/mo",
  },
  {
    name: "Surveys & Forms",
    replaces: "Typeform/Jotform",
    price: "$49/mo",
  },
  {
    name: "Email Marketing",
    replaces: "Mailchimp / ActiveCampaign",
    price: "$99/mo",
  },
  {
    name: "2-Way SMS Marketing",
    replaces: "Twilio / Podium",
    price: "$99/mo",
  },
  {
    name: "Booking & Appointments",
    replaces: "Calendly / Acuity",
    price: "$29/mo",
  },
  {
    name: "Workflow Automations",
    replaces: "Zapier / Make",
    price: "$169/mo",
  },
  {
    name: "Courses / Products",
    replaces: "Kajabi / Teachable",
    price: "$99/mo",
  },
  {
    name: "Call Tracking",
    replaces: "CallRail",
    price: "$49/mo",
  },
  {
    name: "Reputation Management",
    replaces: "BirdEye / Podium",
    price: "$159/mo",
  },
  {
    name: "Gray-Labeled Mobile App",
    replaces: "Custom Dev",
    price: "$200+/mo",
  },
  {
    name: "OVERALL PRICE",
    replaces: "",
    price: "$1,612/mo",
  },
  
];