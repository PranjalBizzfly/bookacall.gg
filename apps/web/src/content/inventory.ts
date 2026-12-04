import { COMPANY_GROUPS } from "./inventory-company.ts";

// The route inventory: 300 product routes, then the company pages. Numbers follow the master brief. A route goes live only when it has content.

export interface Route { n: number; title: string; path: string; category: string }

const slug = (s: string) => s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function category(name: string, base: string, start: number, titles: string, strip = /^$/): Route[] {
  return titles.split("|").map((title, i) => ({
    n: start + i, title, category: name, path: `${base}/${slug(title.replace(strip, ""))}`,
  }));
}

const marketing: Route[] = ([
  ["Home", "/"], ["About BookACall", "/about"], ["Product Overview", "/product"], ["How BookACall Works", "/how-it-works"],
  ["Features Overview", "/features"], ["Benefits", "/benefits"], ["Why BookACall", "/why-bookacall"], ["Use Cases", "/use-cases"],
  ["Customer Booking Experience", "/customer-experience"], ["Consultant Experience", "/consultant-experience"],
  ["Paid Consultation Platform", "/paid-consultation-platform"], ["Calendar Booking Platform", "/calendar-booking-platform"],
  ["Meeting Scheduling Platform", "/meeting-scheduling-platform"], ["Consultation Monetization", "/consultation-monetization"],
  ["Online Booking Software", "/online-booking-software"], ["Product Tour", "/product-tour"], ["Interactive Product Demo", "/demo"],
  ["BookACall for Businesses", "/for-businesses"], ["BookACall for Professionals", "/for-professionals"], ["Contact Us", "/contact"],
] as const).map(([title, path], i) => ({ n: i + 1, title, path, category: "Marketing" }));

const auth: Route[] = ([
  ["Sign Up", "/signup"], ["Login", "/login"], ["Google Sign Up", "/signup/google"], ["Forgot Password", "/forgot-password"],
  ["Reset Password", "/reset-password"], ["Email Verification", "/verify-email"], ["Account Activation", "/activate"],
  ["Onboarding", "/onboarding"], ["Consultant Onboarding", "/onboarding/consultant"], ["Company Onboarding", "/onboarding/company"],
  ["Create Consultant Profile", "/onboarding/profile"], ["Create Consultation Service", "/onboarding/service"],
  ["Connect Calendar", "/onboarding/calendar"], ["Connect Payment Gateway", "/onboarding/payments"], ["Dashboard Entry", "/dashboard"],
] as const).map(([title, path], i) => ({ n: 286 + i, title, path, category: "Application" }));

const company: Route[] = COMPANY_GROUPS.flatMap(([, category, base, entries]) =>
  entries.split("|").map((entry) => {
    const [path, title] = entry.split(":") as [string, string];
    return { category, title, path: `${base}/${path}`, n: 0 };
  }),
).map((r, i) => ({ ...r, n: 301 + i }));

const ALL: Route[] = [
  ...marketing,
  ...category("Features", "/features", 21, "Consultation Booking|Online Scheduling|Personal Booking Pages|Personalized Booking Links|Multiple Booking Pages|Consultation Services|Flexible Meeting Durations|Paid Meetings|Individual Pricing Management|Multiple Currency Support|Availability Management|Calendar Synchronization|Timezone Management|Automatic Meeting Generation|Google Meet Integration|Zoom Integration|Microsoft Outlook Integration|Google Calendar Integration|Booking Confirmation|Booking Reminders|Meeting Notifications|Rescheduling Management|Cancellation Management|Customer Management|Consultation History|Booking Analytics|Consultation Revenue Analytics|Consultation Reviews|Booking Forms|Custom Intake Forms|Consultation Questionnaires|Automated Email Notifications|Booking Widgets|Website Embedding|Consultation Packages|Group Consultations|Recurring Consultations|Consultation Subscriptions|Consultant Profile Customization|Booking Page Customization"),
  ...category("Solutions", "/solutions", 61, "BookACall for Founders|BookACall for CEOs|BookACall for Entrepreneurs|BookACall for Business Owners|BookACall for Consultants|BookACall for Coaches|BookACall for Mentors|BookACall for Advisors|BookACall for Leadership Teams|BookACall for Employees|BookACall for Freelancers|BookACall for Agencies|BookACall for Startups|BookACall for Enterprises|BookACall for Marketing Consultants|BookACall for Business Strategists|BookACall for Technology Consultants|BookACall for Software Developers|BookACall for AI Consultants|BookACall for Career Mentors|BookACall for Executive Coaches|BookACall for Financial Advisors|BookACall for Management Consultants|BookACall for Product Consultants|BookACall for Design Consultants|BookACall for HR Consultants|BookACall for Sales Consultants|BookACall for Startup Mentors|BookACall for Leadership Coaches|BookACall for Business Mentorship|BookACall for Personal Mentorship|BookACall for Strategy Sessions|BookACall for Technical Consultations|BookACall for Investment Discussions|BookACall for Professional Guidance|BookACall for Online Coaching|BookACall for Knowledge Monetization|BookACall for Expert Consultations|BookACall for Professional Services|BookACall for Independent Professionals", /^BookACall for /),
  ...category("Business", "/business", 101, "Company Management|Team Management|Consultant Management|Employee Invitations|Team Booking Management|Company Booking Dashboard|Company Consultation Profiles|Department Management|Role-Based Access Control|Multi-Company Management|Company Branding|Company Payment Configuration|Company Calendar Management|Team Availability Management|Team Consultation Services|Company Revenue Analytics|Consultant Performance Analytics|Company Booking Reports|Employee Consultation Permissions|Company Consultation Policies|Company Profile Settings|Team Member Profiles|Company Booking Pages|Company Scheduling|Enterprise Consultation Management|Organization Administration|Centralized Consultation Management|Team Payment Reports|Company Integration Settings|Enterprise Dashboard"),
  ...category("Scheduling", "/scheduling", 131, "Calendar Scheduling|Availability Calendar|Weekly Calendar View|Monthly Calendar View|Daily Calendar View|Calendar Sync|Google Calendar Scheduling|Outlook Calendar Scheduling|Calendar Conflict Prevention|Double Booking Prevention|Working Hours Configuration|Break Time Configuration|Holiday Management|Unavailable Date Management|Buffer Time Management|Booking Slot Configuration|Advance Booking Configuration|Consultation Timezone Settings|International Scheduling|Calendar Event Management|Booking Slot Reservation|Temporary Slot Locking|Calendar Availability Rules|Calendar Exceptions|Calendar Integrations|Calendar Permissions|Meeting Rescheduling|Calendar Notifications|Calendar Automation|Calendar Management Dashboard"),
  ...category("Payments", "/payments", 161, "Consultation Payments|Payment Processing|Paid Booking Software|Consultation Pricing|Multiple Currency Payments|INR Consultation Payments|USD Consultation Payments|AED Consultation Payments|Payment Gateway Integration|Razorpay Integration|Stripe Integration|PayPal Integration|Payment Confirmation|Payment Failure Management|Payment Refunds|Partial Refunds|Payment Reconciliation|Consultation Revenue|Earnings Dashboard|Payment Reports|Invoice Generation|Downloadable Receipts|Consultation Booking Fees|Platform Commission Management|Revenue Settlement|Company Revenue Management|Consultant Earnings|Payment Security|Financial Analytics|SaaS Monetization"),
  ...category("Integrations", "/integrations", 191, "Integrations Overview|Google Calendar|Google Meet|Zoom|Microsoft Outlook|Microsoft Teams|Razorpay|Stripe|PayPal|Linkit.gg Integration|PLR.gg Integration|eCard.gg Integration|SigChanger.com Integration|Website Booking Integration|Consultation Booking Widget|API Integration|Webhook Integration|Developer Platform|API Documentation|Integration Management|Email Integration|WhatsApp Business Integration|SMS Notifications|Third-Party Calendar Integrations|External Meeting Link Integration"),
  ...category("Pricing", "/pricing", 216, "Pricing|Free Plan|Professional Plan|Business Plan|Enterprise Plan|Subscription Management|SaaS Billing|Subscription Features|Pricing Comparison|Plan Comparison|Upgrade Plan|Billing Management|Enterprise Pricing|Platform Commission Plans|Premium Consultant Features|API Usage Plans|Booking Limits|Team Subscription Plans|Custom Domain Plans|Frequently Asked Pricing Questions")
    .map((r) => (r.n === 216 ? { ...r, path: "/pricing" } : r)),
  ...category("Trust & Support", "/trust", 236, "Security Overview|Privacy Overview|Data Protection|Multi-Tenant Security|Role-Based Security|Payment Security|Calendar Data Security|Meeting Link Security|Account Security|Authentication|Google OAuth|Multi-Factor Authentication|Audit Logs|Compliance Overview|Data Management|Customer Support|Help Center|FAQs|Troubleshooting|System Status"),
  ...category("Resources", "/resources", 256, "Resources|Blog|Blog Categories|Consultation Booking Guides|Scheduling Guides|Calendar Management Guides|Consultation Monetization Guides|Founder Consultation Guides|Business Mentorship Guides|Consultant Growth Guides|Leadership Consultation Guides|Paid Meeting Guides|Online Scheduling Guides|Consultation Pricing Guides|Calendar Integration Guides|Payment Integration Guides|Meeting Automation Guides|Consultant Profile Guides|Team Management Guides|SaaS Business Guides|Consultation Platform Comparisons|Booking Software Comparisons|Consultation Industry Insights|Product Updates|Release Notes|Tutorials|Video Tutorials|Case Studies|Customer Stories|Consultation Success Stories")
    .map((r) => (r.n === 256 ? { ...r, path: "/resources" } : r)),
  ...auth,
  ...company,
];

// A page's address is its full section name then its page name, so neither can drift from the URL.
const address = (r: Route) => {
  const section = slug(r.category.replace("&", "and")), page = slug(r.title.replace("&", "and"));
  return section === page ? `/${section}` : `/${section}/${page}`;
};
export const ROUTES: Route[] = ALL.map((r) => (r.path === "/" ? r : { ...r, path: address(r) }));

/** First path segments that consultant booking slugs (bookacall.gg/{slug}) must never take. */
export const RESERVED_SLUGS = new Set([
  ...ROUTES.map((r) => r.path.split("/")[1]!).filter(Boolean),
  "company", "company-admin", "super-admin", "booking", "api", "explore",
]);
