// Pages from the "Master Website & Subdomain Architecture" document, grouped by the content file that writes them.
// Section 6 (reporting and engagement subdomains) is left out on purpose.
// Subdomain entries are pages under /ecosystem until the subdomains themselves exist.

type Group = [file: string, category: string, base: string, entries: string];

export const COMPANY_GROUPS: Group[] = [
  ["company-a", "About Us", "/about", "our-story:Our Story|mission-vision:Mission and Vision|values:Our Values|leadership:Leadership|team:Our Team|locations:Our Locations|awards:Awards and Recognition"],
  ["company-a", "Offerings", "", "products:Products|services:Services|solutions:Solutions|industries:Industries"],
  ["company-a", "Customers", "", "customers:Customers|case-studies:Case Studies Hub|testimonials:Testimonials|success-stories:Success Stories Hub"],
  ["company-b", "Library", "", "blog:Company Blog|insights:Insights|guides:Guides|reports:Reports|whitepapers:Whitepapers|webinars:Webinars|events:Events"],
  ["company-b", "Partnerships", "", "partners:Partners|partners/become-a-partner:Become a Partner|partners/find-a-partner:Find a Partner|vendors:Vendors|vendors/become-a-vendor:Become a Vendor|vendors/requirements:Vendor Requirements|vendors/policies:Vendor Policies|affiliates:Affiliates|affiliates/join:Join as an Affiliate|affiliates/terms:Affiliate Terms"],
  ["company-c", "Corporate", "", "careers:Careers|news:News|media:Media|investors:Investors|sustainability:Sustainability|esg:ESG|csr:Social Responsibility|governance:Governance"],
  ["company-c", "Trust Center", "", "trust:Trust Center|trust/security:Security Practices|trust/privacy:Privacy Practices|trust/compliance:Compliance|trust/certifications:Certifications|trust/responsible-disclosure:Responsible Disclosure"],
  ["company-c", "Feedback and Speak Up", "", "feedback:Feedback|feedback/complaints:Complaints|speak-up:Speak Up|speak-up/anonymous-report:Anonymous Report|speak-up/ethics:Ethics Concerns|speak-up/workplace:Workplace Concerns|speak-up/whistleblower:Whistleblower Procedure"],
  ["company-d", "Support", "", "support:Support|support/help-centre:Help Centre|support/faq:Support FAQ|support/contact:Contact Support"],
  ["company-d", "Contact", "/contact", "sales:Contact Sales|media:Media Enquiries|partners:Partnership Enquiries|locations:Contact by Location"],
  ["company-d", "Legal", "", "legal:Legal|legal/terms:Terms and Conditions|legal/privacy:Privacy Policy|legal/cookies:Cookie Policy|legal/accessibility:Accessibility|legal/notices:Legal Notices|legal/disclaimer:Disclaimer|legal/licenses:Licenses|legal/dpa:Data Processing Agreement"],
  ["ecosystem-a", "Customer Ecosystem", "/ecosystem", "account:Account Centre|portal:Customer Portal|support:Support Desk|community:Community|academy:Academy|billing:Billing Centre|onboarding:Onboarding Hub|feedback:Product Feedback"],
  ["ecosystem-a", "Business Ecosystem", "/ecosystem", "partners:Partner Portal|vendors:Vendor Portal|affiliates:Affiliate Portal|resellers:Reseller Portal|marketplace:Marketplace|procurement:Procurement"],
  ["ecosystem-b", "Technology Ecosystem", "/ecosystem", "developers:Developers|docs:Documentation|api:API|status:Service Status|integrations:Integrations Hub|sandbox:Sandbox|labs:Labs|changelog:Changelog"],
  ["ecosystem-b", "Corporate Ecosystem", "/ecosystem", "careers:Careers Portal|trust:Trust Portal|media:Media Portal|investors:Investor Portal|sustainability:Sustainability Portal"],
  ["deals", "Deals", "/deals", "black-friday:Black Friday Deals|cyber-monday:Cyber Monday Deals|11-11-singles-day:11.11 Singles' Day Deals|christmas:Christmas Deals|new-year:New Year Deals|boxing-day:Boxing Day Deals|year-end-clearance:Year End Clearance|easter:Easter Deals|valentines-day:Valentine's Day Deals|summer-sale:Summer Sale|back-to-business:Back to Business|spring-sale:Spring Sale|anniversary:Anniversary Offers|founders-day:Founders' Day|flash-sale:Flash Sale|lifetime-deal:Lifetime Deal|startup-small-business:Startup and Small Business|world-productivity-day:World Productivity Day|halloween:Halloween Deals|secret-deal:Secret Deal"],
];
