import type { PageContent } from "./types.ts";

// Support, contact and legal pages. No channels, response times or legal terms are confirmed.
const DRAFT = (topic: string) =>
  `Draft outline of the ${topic}, awaiting legal review. It is not in force, creates no rights or obligations, and is not legal advice.`;

const pages: Record<string, PageContent> = {
  "/support": {
    title: "Support", heading: "Where to turn when a booking question comes up",
    description: "How support for BookACall is planned: which route suits customers, consultants and company admins, and what is not yet open.",
    lead: "Support starts with knowing who can actually fix your problem. This page sorts that out for the planned product, and says plainly which help routes do not exist yet.",
    sections: [
      { kind: "prose", heading: "What is available today", paragraphs: [
        "BookACall is still in development, so there are no live accounts, bookings or support queue. No support email, phone line, chat or form has been published, and no response time has been promised.",
        "Support channels will be listed here once they exist: [Placeholder: support channels and hours]. Until then the written pages and the slot selection demo are the ways to learn how the product is meant to behave.",
      ] },
      { kind: "table", heading: "Who owns which problem", intro: "In the design, many questions are best answered by the person you booked, not by the platform:", columns: ["Your question", "First port of call", "Why"], rows: [
        ["Can the session move to another day?", "The booking's secure link", "Rescheduling follows the consultant's policy and rechecks availability"],
        ["Will I get money back after cancelling?", "The consultant's cancellation policy", "Refund terms are configured per service and tracked apart from cancellation"],
        ["I paid but see no confirmation", "Platform support, once open", "Confirmation depends on the verified payment notification"],
        ["A colleague cannot see their profile", "Your company administrator", "Roles and visibility are set inside the company"],
        ["What should I prepare for the call?", "Your consultant", "Only they know what the session will cover"],
      ] },
      { kind: "cards", heading: "Three kinds of people, three kinds of help", items: [
        ["Customers", "No account is required to book, so help is designed around the booking itself: its reference, secure link and confirmation email."],
        ["Consultants", "Questions will mostly concern services, availability, calendar connections, meeting links and earnings views."],
        ["Company administrators", "Invitations, permissions, branding, company payment settings and reports sit with the admin of that company only."],
      ] },
      { kind: "steps", heading: "Before you ask anyone", intro: "A hypothetical customer whose meeting link has not arrived could work through this:", items: [
        ["Find the confirmation", "Search the inbox and spam folder for the address typed at checkout."],
        ["Read the status", "A confirmed booking may show meeting generation as pending while the system retries."],
        ["Check the clock", "Slots are shown in your local timezone, so compare the date and time with your own calendar."],
        ["Note the details", "Keep the booking reference, the consultant's name, the service and what you expected to happen."],
      ] },
      { kind: "list", heading: "What never to send with a support request", intro: "Whatever channel is eventually offered, keep these out of it:", items: [
        "Full card numbers, expiry dates or security codes",
        "Passwords or one-time sign-in codes",
        "A meeting host start link, which is meant for the host alone",
        "Private calendar entries belonging to you or anyone else",
        "Screenshots that show other customers' details",
      ] },
      { kind: "prose", heading: "Problems the design tries to handle without you", paragraphs: [
        "Several awkward moments are planned for in the product itself. An unpaid slot hold is released after a timeout, duplicate payment notifications are processed once, and a failed meeting link is retried with administrators alerted if it stays unresolved.",
        "That should reduce the number of requests, but it does not remove the need for people. Disputes and refund requests are listed among the platform administrator's responsibilities.",
      ] },
    ],
    faqs: [
      ["How do I reach support right now?", "You cannot yet. No channel has been published because the service is not operating. [Placeholder: support contact route]."],
      ["Is there a guaranteed reply time?", "None has been set. Any commitment would be published alongside the support terms: [Placeholder: response targets]."],
      ["I received a message claiming to be BookACall support. What now?", "Treat it with caution. No official support address has been announced, so do not share codes, passwords or payment details in reply."],
      ["Can support change a consultant's price for me?", "The design leaves pricing to consultants, and a confirmed booking keeps the price it was made at."],
    ],
    related: ["/support/help-centre", "/support/support-faq", "/support/contact-support"],
  },

  "/support/help-centre": {
    title: "Help Centre", heading: "A help centre organised around the job you are doing",
    description: "The planned structure of the BookACall Help Centre: article topics by task, how articles will be written and what exists now.",
    lead: "Rather than one long list of articles, the Help Centre is planned as a set of task paths. Here is the map, so you can see where each answer will live.",
    sections: [
      { kind: "prose", heading: "State of the library", paragraphs: [
        "No help articles have been published yet. The screens they would describe are still being built, and writing step-by-step instructions before then would mean guessing at button names.",
        "What follows is the intended table of contents, drawn from the product specification. Titles may change as the product takes shape.",
      ] },
      { kind: "cards", heading: "Shelf one: setting up to be booked", items: [
        ["Building your profile", "Photograph, designation, biography, expertise, languages, timezone and links."],
        ["Choosing visibility", "The difference between public, unlisted and hidden, and what each does to your link."],
        ["Creating services", "Naming a consultation, enabling 15, 30 or 60 minutes and pricing each duration."],
        ["Setting availability", "Working days, breaks, holidays, buffers, notice periods and daily limits."],
        ["Connecting tools", "Google Calendar, Zoom or a manual meeting link."],
      ] },
      { kind: "table", heading: "Shelf two: when something looks wrong", intro: "Troubleshooting articles are planned to start from the symptom:", columns: ["Symptom", "Article will check"], rows: [
        ["No slots appear on my page", "Working hours, minimum notice, booking window, daily and weekly limits"],
        ["A busy time is still offered", "Whether the calendar is connected and syncing"],
        ["Times look shifted by an hour", "Timezone settings and daylight saving changes"],
        ["Checkout expired", "The payment timeout that releases a held slot"],
        ["Booking page is unreachable", "Hidden visibility or a changed custom booking URL"],
      ] },
      { kind: "steps", heading: "How each article is meant to read", items: [
        ["State who it is for", "Customer, consultant, company admin or platform admin, in the first line."],
        ["Give the outcome", "Say what will be true when you finish."],
        ["Walk through it", "Numbered actions using the labels that appear on screen."],
        ["Cover the exception", "What to do when the expected result does not happen."],
        ["Point onward", "One next article, so you are not left searching."],
      ] },
      { kind: "prose", heading: "A worked example of finding an answer", paragraphs: [
        "Imagine a mentor who offers Saturday mornings and notices that nobody can pick this Saturday. They would open the availability shelf, choose the article about missing slots, and compare their minimum advance notice with the hours remaining before Saturday.",
        "If the notice period is two days and it is already Friday, nothing is broken. The article would explain the rule and how to change it, which is more useful than a general promise to investigate.",
      ] },
      { kind: "list", heading: "Learn from these pages in the meantime", intro: "Some planned behaviour is already described elsewhere on the site:", items: [
        "The slot selection demo shows how choosing a time might feel, using example hours",
        "Feature pages describe availability, reminders, rescheduling and cancellation",
        "Scheduling pages go deeper on conflicts, slot holds and timezones",
        "Trust pages set out how security and privacy are intended to work",
      ] },
    ],
    faqs: [
      ["Can I search the Help Centre?", "There is nothing to search yet, and no search tool has been built for it."],
      ["Will help be available in other languages?", "Multiple languages are noted as a future idea for notification templates. Help article languages are undecided: [Placeholder: help languages]."],
      ["Will customers need to sign in to read articles?", "The intention is not decided, though booking itself is designed to work without an account."],
      ["Where will video walkthroughs go?", "None have been recorded. If they are made, they should sit beside the written article for the same task."],
    ],
    related: ["/support", "/support/support-faq", "/marketing/interactive-product-demo"],
  },

  "/support/support-faq": {
    title: "Support FAQ", heading: "Answers to the sticky moments in a booking",
    description: "Support questions about BookACall's planned behaviour: payments without confirmation, missing links, rescheduling and access.",
    lead: "These questions are about things going sideways: money leaving without a confirmation, links not showing up, plans changing. The answers describe how the product is designed to respond.",
    sections: [
      { kind: "prose", heading: "How to read these answers", paragraphs: [
        "BookACall is not yet taking bookings. Read each answer as the intended behaviour, not as a report on a running service, and expect details to be refined during development.",
      ] },
      { kind: "table", heading: "Payment and confirmation", columns: ["What happened", "What the design does"], rows: [
        ["Money left my bank, page still says pending", "Waits for the provider's signed notification and handles late ones safely"],
        ["Payment failed but I landed on a success page", "Does not confirm; the redirect alone proves nothing"],
        ["I pressed pay twice", "Aims to prevent duplicate payment and process each event once"],
        ["I took too long at checkout", "Releases the held slot after the configured timeout"],
        ["The slot changed while I was paying", "Rechecks availability before confirming"],
      ] },
      { kind: "cards", heading: "After the booking is confirmed", items: [
        ["No meeting link yet", "The booking stays confirmed, link creation is retried and administrators are alerted if it keeps failing."],
        ["Need another time", "Use the secure booking link. The new slot is validated again and the consultant's policy applies."],
        ["Need to cancel", "Cancellation and any refund are recorded separately, so one status does not imply the other."],
        ["Reminders", "Email reminders are planned at 24 hours, 1 hour and 15 minutes before a customer's session."],
      ] },
      { kind: "list", heading: "Statuses you might see", intro: "The specification names these booking states, among others:", items: [
        "Slot Held and Payment Pending, while checkout is in progress",
        "Confirmed, once payment has been verified",
        "Rescheduled, Completed or No Show, as the session moves on",
        "Refund Pending, Partially Refunded or Refunded, for money returned",
        "Payment Failed or Expired, when checkout did not finish",
      ] },
      { kind: "steps", heading: "A hypothetical late notification", intro: "A customer pays for a 30 minute session and the provider is slow to report it.", items: [
        ["Waiting", "The customer sees that payment is still being checked rather than a false confirmation."],
        ["Notification arrives", "The signature is verified and the booking is processed a single time."],
        ["Outcome", "If the slot can still be honoured, confirmation and meeting details follow."],
        ["If it cannot", "How a paid but unavailable slot is resolved is to be defined: [Placeholder: late payment remedy]."],
      ] },
      { kind: "prose", heading: "When a calendar or meeting account disconnects", paragraphs: [
        "A consultant may revoke access or change a password on the connected account without realising what depends on it. The specification lists this among the cases that must be tested, because open slots could stop reflecting real commitments.",
        "The sensible response is to reconnect, then look over upcoming bookings for clashes created in the gap. How the product will warn the consultant is not yet specified: [Placeholder: disconnection alerts].",
      ] },
    ],
    faqs: [
      ["Do I need a password to manage my booking?", "No. Customers are designed to reach booking details through a secure link; optional registration may be added for repeat visitors."],
      ["I lost the email with my secure link. Can it be sent again?", "A resend or recovery method has not been specified: [Placeholder: link recovery process]."],
      ["Why can't I see what the consultant is doing at a busy time?", "Private calendar details are never meant to be shown to customers. A busy period is simply not offered."],
      ["Is a card number stored by BookACall?", "The design says card details and security codes are never stored, with hosted checkout or tokenisation from the payment provider."],
      ["Can I get a receipt?", "Downloadable invoices and receipts are part of the planned payment management."],
      ["What if my consultant does not attend?", "A No Show status is planned, but the remedy for a missed session is not settled: [Placeholder: no-show policy]."],
    ],
    related: ["/support", "/support/help-centre", "/trust-and-support/payment-security"],
  },

  "/support/contact-support": {
    title: "Contact Support", heading: "Writing a support request that can be acted on",
    description: "Contact Support for BookACall is not open yet. See what a useful request will contain and what to try in the meantime.",
    lead: "There is no way to send a support request from this page yet. What it can do is show you how to describe a problem well, ready for when a channel opens.",
    sections: [
      { kind: "prose", heading: "No channel is open", paragraphs: [
        "This page has no contact form, and no support address or telephone number has been announced. The service is in development, so there are no live bookings to repair.",
        "When a route is ready it will appear here: [Placeholder: support request channel]. Please do not rely on any address you find elsewhere that claims to be official.",
      ] },
      { kind: "table", heading: "Details that save a second exchange", columns: ["Detail", "Example of a useful form", "Who needs it"], rows: [
        ["Booking reference", "The code from the confirmation message", "Customers and consultants"],
        ["Time and timezone", "Tuesday 15:00, Asia/Dubai", "Anyone reporting a scheduling fault"],
        ["Expected result", "I expected a meeting link after payment", "Everyone"],
        ["Actual result", "Status shows confirmed with link pending", "Everyone"],
        ["Your role", "Customer, consultant or company admin", "Everyone"],
      ] },
      { kind: "cards", heading: "Compare a weak and a strong message", intro: "Both examples are invented.", items: [
        ["Hard to act on", "“Payment not working, fix urgently.” It names no booking, time, device or error."],
        ["Easy to act on", "“I tried to pay for a 60 minute session on Monday evening, Kolkata time. The checkout expired and the slot is no longer shown.”"],
        ["Why it matters", "The second version suggests where to look: the payment timeout and the release of the held slot."],
      ] },
      { kind: "list", heading: "Try these first once the product is live", intro: "Some matters will be quicker without contacting the platform:", items: [
        "Reschedule or cancel from the secure booking link, within the consultant's policy",
        "Ask your consultant about the content or preparation of the session",
        "Ask your company administrator about invitations and permissions",
        "Reconnect a calendar or meeting account that has stopped syncing",
      ] },
      { kind: "steps", heading: "What should happen after you send it", intro: "This is a proposed flow, not an agreed service level.", items: [
        ["Acknowledgement", "You learn that the request was received and how to refer to it."],
        ["Identity check", "Booking or account details are verified before anything private is discussed."],
        ["Investigation", "Booking, payment and audit records are compared, within access permissions."],
        ["Resolution", "You are told what was found and what changed, or why nothing could."],
      ] },
      { kind: "prose", heading: "Urgent cases", paragraphs: [
        "A session starting within the hour is the hardest case to support. No emergency or out-of-hours help has been committed to, so do not plan around it. If you already have another way to reach your consultant, use it to agree what happens next.",
        "If you suspect a payment was taken fraudulently, your bank or card issuer can act on it independently of any platform.",
      ] },
      { kind: "prose", heading: "Following up without starting over", paragraphs: [
        "Reply within the same thread or quote the same reference when you add information, and say what has changed since your first message. A second, separate request about one booking tends to split the history between two places.",
      ] },
    ],
    faqs: [
      ["When will this page accept requests?", "No date has been announced for opening support or for launching the product."],
      ["Can someone else contact support about my booking?", "Rules for acting on another person's behalf are not decided: [Placeholder: authorised representative rules]."],
      ["Should I attach screenshots?", "They help when they show the error and the time. Crop out card details, other people's information and secure links."],
      ["Is this where I report a security flaw?", "No. Security reports have their own responsible disclosure page in the Trust Center."],
    ],
    related: ["/support", "/support/support-faq", "/trust-center/responsible-disclosure"],
  },

  "/contact/contact-sales": {
    title: "Contact Sales", heading: "Preparing for a sales conversation about your team",
    description: "Sales enquiries for BookACall are not open yet. Use this to scope your team, payments and calendar needs before they are.",
    lead: "If you are weighing BookACall for a company, the useful work can start now: writing down who would be booked, how money should flow and what must be true before you switch.",
    sections: [
      { kind: "prose", heading: "Where sales stands", paragraphs: [
        "Nothing is for sale yet. There are no published prices, contracts or sales contacts, and this page has no enquiry form. [Placeholder: sales contact route].",
        "Plan names such as Free, Professional, Business and Enterprise are potential tiers in the specification. Their limits and prices have not been set.",
      ] },
      { kind: "table", heading: "A scoping sheet to fill in", columns: ["Decision", "Question to settle internally"], rows: [
        ["Who is bookable", "Founders only, leadership, or any authorised employee?"],
        ["Approval", "Should an administrator approve profiles before they go live?"],
        ["Revenue", "Should the company receive consultation fees, or another arrangement?"],
        ["Currencies", "Which of INR, AED and USD do your clients pay in?"],
        ["Calendars", "Which calendar systems do the bookable people use?"],
        ["Branding", "Which logo, colours and company description should appear?"],
      ] },
      { kind: "cards", heading: "Points to raise early", items: [
        ["Payment eligibility", "No gateway is confirmed, and not every gateway account can collect or settle every currency."],
        ["Payouts", "Automatic payouts to individual consultants are not assumed; they need provider approval and regulatory onboarding."],
        ["Roadmap items", "Single sign-on and custom domains are enterprise ideas for later, so do not treat them as included."],
        ["Several affiliations", "One person is designed to belong to more than one company without a duplicate account."],
      ] },
      { kind: "prose", heading: "A hypothetical scoping exercise", paragraphs: [
        "Picture a twelve-person advisory firm where four partners take paid calls and an office manager runs the calendar. Their list might read: company receives revenue, AED and USD pricing, profiles approved before publishing, and monthly reports exported to a spreadsheet.",
        "The same list exposes open questions, such as whether the office manager should see customer details. Role permissions are where that gets decided, so it belongs in the first conversation.",
      ] },
      { kind: "steps", heading: "A sensible order for evaluating", items: [
        ["Name the problem", "Count how requests for paid time arrive today and who handles them."],
        ["Mark the must-haves", "Separate what blocks adoption from what would merely be nice."],
        ["Check the design", "Compare your list with the business pages and note gaps."],
        ["Wait for terms", "Do not budget on assumed prices; ask for written terms once they exist."],
      ] },
      { kind: "list", heading: "Questions to put to any booking vendor", intro: "Use these on BookACall once sales opens, and on anything you compare it with:", items: [
        "Which of the features shown are built and which are planned?",
        "Who holds the money between a customer's payment and our account?",
        "What is charged per user, per booking or per transaction?",
        "How do we export bookings and customer records if we leave?",
        "What happens to future bookings when an employee departs?",
        "How is it demonstrated that other companies cannot see our data?",
        "Which service commitments are written into the contract?",
      ] },
      { kind: "prose", heading: "Who should be in the room", paragraphs: [
        "A booking product touches more than the people who take calls. Finance will care about settlement, tax and refunds, whoever handles privacy will care about customer details, and IT will care about calendar connections and sign-in.",
        "Gathering their requirements before a sales discussion avoids approving a tool that one of them later has to block. Name one person to own the decision and one to own day-to-day administration.",
      ] },
    ],
    faqs: [
      ["Can I request a quote?", "Not yet. There is no pricing to quote from and no channel to receive the request."],
      ["Can we join an early access list?", "No such list has been announced: [Placeholder: early access arrangements]."],
      ["Is a minimum team size required?", "None has been stated. The design includes independent consultants as well as companies."],
      ["Can I see a live product demonstration?", "There is a slot selection demo with example hours. A guided sales demonstration is not offered at present."],
    ],
    related: ["/marketing/bookacall-for-businesses", "/pricing", "/business/company-management"],
  },

  "/contact/media-enquiries": {
    title: "Media Enquiries", heading: "For journalists and writers covering BookACall",
    description: "Press information for BookACall: what can be accurately reported about the product today and what has not been announced.",
    lead: "If you are writing about paid consultations or about this product, accuracy matters more than speed. Here is what can fairly be said today, and what cannot.",
    sections: [
      { kind: "prose", heading: "No press contact yet", paragraphs: [
        "A media contact, spokesperson and press kit have not been published, and there is no enquiry form here. [Placeholder: media contact and spokesperson].",
        "Please do not attribute a quotation or statement to BookACall unless it has been issued through a channel the company has confirmed.",
      ] },
      { kind: "table", heading: "Fair to report and not fair to report", columns: ["Supported by current pages", "Not supported"], rows: [
        ["A paid consultation booking product is in development", "That the service is live or taking payments"],
        ["It is designed for several companies and independent consultants", "Any number of customers, users or bookings"],
        ["INR, AED and USD are the first planned currencies", "A confirmed payment provider"],
        ["Google Meet and Zoom links are planned", "Support for other meeting tools"],
        ["Potential subscription tiers are being considered", "Any price, commission rate or launch date"],
      ] },
      { kind: "cards", heading: "Possible story angles, with their limits", items: [
        ["Informal advice requests", "The product starts from the habit of asking busy people for a call through scattered messages."],
        ["Payment before confirmation", "The design confirms a booking only after the payment is verified on the server."],
        ["Time across borders", "Availability is set in the consultant's timezone and shown in the customer's."],
        ["Company separation", "Each company is intended to have an isolated environment; this is a design goal, not an audited claim."],
      ] },
      { kind: "list", heading: "What to include when a route opens", intro: "A clear enquiry usually states:", items: [
        "Your name, publication and role",
        "The subject of the piece and the questions you want answered",
        "Your deadline, with the timezone",
        "Whether you need written comment, an interview or images",
        "Which facts you would like checked before publication",
      ] },
      { kind: "prose", heading: "Names, marks and images", paragraphs: [
        "No official logo files, brand guidelines or approved photographs have been released for press use. Screens shown during development may differ from the finished product, so label any image of the demo as a demonstration with example data.",
        "References to other products, such as meeting or calendar services, describe planned connections and do not indicate a partnership or endorsement.",
      ] },
      { kind: "steps", heading: "Checking a claim before you print it", items: [
        ["Find the source page", "Locate the statement on this site rather than relying on a summary elsewhere."],
        ["Note the tense", "Wording such as “is designed to” or “will” describes intent, so keep it that way in your copy."],
        ["Look for placeholders", "A marked placeholder means the fact is undecided or unpublished."],
        ["Separate roadmap", "Group sessions, packages, recurring bookings and AI assistance are later ideas, not current features."],
        ["Date your reading", "Record when you looked, since a product in development changes."],
      ] },
      { kind: "prose", heading: "A hypothetical correction", paragraphs: [
        "Suppose a draft article says the platform pays consultants automatically. That overstates the design, which does not assume automatic payouts to individuals without payment provider approval and regulatory onboarding.",
        "An accurate version would say that several settlement models are being planned for, including the company or the platform receiving revenue first. If the distinction does not fit the piece, leaving payouts out is safer than simplifying them.",
      ] },
    ],
    faqs: [
      ["Is there a launch announcement I can quote?", "No. No launch date or announcement has been issued."],
      ["Can I interview a founder?", "Interview arrangements are not available through this site yet: [Placeholder: interview requests]."],
      ["Are there market figures from BookACall?", "No statistics have been published, and none should be inferred from these pages."],
      ["How should the product be described in one line?", "A fair wording is: a paid consultation booking platform, currently in development, for companies and independent professionals."],
    ],
    related: ["/marketing/about-bookacall", "/marketing/product-overview", "/marketing/contact-us"],
  },

  "/contact/partnership-enquiries": {
    title: "Partnership Enquiries", heading: "Thinking about building or selling alongside us",
    description: "Partnership enquiries for BookACall: kinds of collaboration the design leaves room for, and how to prepare a proposal.",
    lead: "A good partnership proposal says what your users gain and what each side has to build. No agreements are being accepted yet, so use this page to shape yours.",
    sections: [
      { kind: "prose", heading: "Current position", paragraphs: [
        "No partner programme terms, commercial arrangements or enquiry channel have been published, and this page has no form. [Placeholder: partnership contact route].",
        "Nothing here is an offer. Describing a type of collaboration does not mean it will be accepted or built.",
      ] },
      { kind: "cards", heading: "Kinds of collaboration the design leaves room for", items: [
        ["Profile and link tools", "Products where a person publishes links could show a Book a Consultation entry."],
        ["Websites and agencies", "Sites could use a direct link, an embedded widget or JavaScript integration."],
        ["Software integrators", "APIs and signed webhooks are planned for syncing consultants, bookings and payment status."],
        ["Payment and messaging providers", "A provider layer is planned; no provider has been confirmed."],
      ] },
      { kind: "table", heading: "Match your idea to a technical route", columns: ["You want to", "Likely route", "Maturity"], rows: [
        ["Add a booking button", "Direct link", "Part of the design"],
        ["Show booking inside your page", "Embeddable widget", "Planned in the ecosystem phase"],
        ["React when a booking is confirmed", "Webhook event", "Planned"],
        ["Install through a WordPress plugin", "WordPress integration", "Future idea"],
      ] },
      { kind: "steps", heading: "Shaping a proposal", items: [
        ["Describe the shared user", "Who is already using your service and would benefit from booking paid time?"],
        ["Draw the flow", "Show where the person starts, where they pay and where they land afterwards."],
        ["List the data", "State exactly which details would move between systems and why each is needed."],
        ["Assign the work", "Say what you would build and what you expect from BookACall."],
        ["Name the risk", "Explain what happens if either side is unavailable."],
      ] },
      { kind: "prose", heading: "An invented example", paragraphs: [
        "Suppose a coaching directory wants listed coaches to take bookings without leaving the listing. A first version might be a link per coach, with a later webhook telling the directory that a booking was confirmed.",
        "Starting with the link keeps customer data in one place. Sharing booking details would need a lawful reason, clear notice to customers and agreed deletion rules before any code is written.",
      ] },
      { kind: "list", heading: "Things the ecosystem plan already names", intro: "These connections appear in the specification and are not open slots for others:", items: [
        "Linkit.gg consultation component",
        "PLR.gg profile or business contact link",
        "eCard.gg digital card button",
        "SigChanger.com email signature button, marked as a priority",
      ] },
      { kind: "prose", heading: "Security expectations for anything connected", paragraphs: [
        "The specification requires integration endpoints to use authentication, authorisation, request validation, rate limiting and event signature verification. A partner should expect to check signatures on incoming events and to keep credentials out of source code and browsers.",
        "Plan for the same event arriving more than once or later than expected. If your system creates a record each time it hears about a booking, a repeated delivery should not create a second one. Also decide how you will reconcile if a notification never arrives, for instance by checking booking status on a schedule once an API exists.",
      ] },
      { kind: "list", heading: "Include these when you eventually write", intro: "A short note covering the following is easier to assess than a long deck:", items: [
        "Your organisation and the people it serves",
        "The one workflow you want to improve",
        "The countries and currencies involved",
        "Who would support users when something fails",
      ] },
    ],
    faqs: [
      ["Is there a revenue share for partners?", "No rate or arrangement has been decided: [Placeholder: partner commercial terms]."],
      ["Can I get API access to experiment?", "Not yet. API keys, a sandbox and public documentation have not been released."],
      ["Does an enquiry give me exclusivity?", "No. No exclusivity of any kind is offered or implied."],
      ["I want to resell the product. Is that possible?", "A reseller arrangement has not been defined, so no commitment can be made."],
    ],
    related: ["/partnerships/partners", "/integrations/integrations-overview", "/partnerships/become-a-partner"],
  },

  "/contact/contact-by-location": {
    title: "Contact by Location", heading: "Booking across India, the UAE and further afield",
    description: "BookACall location contacts are not published. Read how India, UAE and global users differ on timezone, currency and payments.",
    lead: "No office addresses or regional phone numbers have been published. What does differ by location is how booking is meant to work, and that is worth knowing now.",
    sections: [
      { kind: "prose", heading: "Addresses and regional contacts", paragraphs: [
        "[Placeholder: registered office, regional addresses and local contact details]. Until these are published, do not assume the company has an office or representative in any particular country.",
        "India, the UAE and global customers are the stated target markets. A target market is not the same as a local presence or a licence to operate there.",
      ] },
      { kind: "table", heading: "How location shapes a booking", columns: ["Where you are", "Timezone example", "Planned currency", "Check before relying"], rows: [
        ["India", "Asia/Kolkata", "INR", "Which payment methods, such as UPI, the chosen gateway offers"],
        ["United Arab Emirates", "Asia/Dubai", "AED", "Whether the merchant account can collect and settle AED"],
        ["United Kingdom", "Europe/London", "Consultant's choice", "Daylight saving shifts and card acceptance"],
        ["United States", "America/New_York", "USD", "The date as well as the hour when booking across continents"],
      ] },
      { kind: "cards", heading: "Rules that travel with you", items: [
        ["Local display", "Customers are meant to see open slots converted to their own timezone."],
        ["Stored consistently", "Booking times are recorded in UTC with the relevant timezone names preserved."],
        ["No silent conversion", "Prices are not converted between currencies unless the consultant explicitly enables it."],
        ["Gateway limits", "Collection and settlement depend on merchant country, currency support and regulation."],
      ] },
      { kind: "prose", heading: "A hypothetical cross-border session", paragraphs: [
        "A consultant in Dubai offers a slot at 18:00 their time. A customer in Mumbai would see 19:30, while one in London sees an earlier hour that changes by season because the UK moves its clocks and the UAE does not.",
        "The price shown depends on what the consultant has set. If only an AED price exists, the customer should not expect an automatic rupee or pound figure.",
      ] },
      { kind: "list", heading: "If you are outside the first markets", intro: "Questions to keep for when contact opens:", items: [
        "Can a consultant in my country receive money through a supported provider?",
        "Which currencies can my customers be charged in?",
        "Which tax rules apply to my sessions, and who calculates them?",
        "Which privacy law governs the customer details I collect?",
        "Will messages and support be available in my language?",
      ] },
      { kind: "prose", heading: "Local obligations stay local", paragraphs: [
        "Consultants remain responsible for their own professional registration, tax and advertising obligations wherever they practise. The platform's pages do not tell you whether a paid consultation is permitted in your field or country.",
      ] },
      { kind: "steps", heading: "Checking a time before an international session", items: [
        ["Read the timezone label", "Confirm the slot list is showing the zone you will be in on the day, not just today."],
        ["Watch the calendar date", "A late evening for one side can be the next morning for the other."],
        ["Allow for travel", "If you will be abroad, compare the confirmation with your destination's time."],
        ["Add it to your calendar", "Let your own calendar convert the time rather than doing the sum by hand."],
        ["Recheck near clock changes", "Weeks when one country has changed its clocks and another has not are the easiest to get wrong."],
      ] },
    ],
    faqs: [
      ["Can I visit an office?", "No address has been published, so there is nowhere to visit."],
      ["Is the service available in my country?", "It is not available anywhere yet. Country availability is undecided: [Placeholder: supported countries]."],
      ["Which timezone will support work in?", "Support hours and their timezone have not been set."],
      ["Can I pay in a currency other than INR, AED or USD?", "The architecture is meant to allow more currencies later, but no additional one is committed."],
    ],
    related: ["/scheduling/international-scheduling", "/payments/multiple-currency-payments", "/marketing/contact-us"],
  },

  "/legal": {
    title: "Legal", heading: "The legal documents, and what each will cover",
    description: "Index of BookACall's planned legal documents. All are draft outlines awaiting legal review and none is in force.",
    notice: DRAFT("legal document set"),
    lead: "This is the index to the planned legal pages. Each is an outline of subjects to be addressed, so you can see what is coming without mistaking it for agreed terms.",
    sections: [
      { kind: "table", heading: "Which document answers which question", columns: ["Document", "Question it will answer", "Mainly for"], rows: [
        ["Terms and Conditions", "What are the rules for using the service and booking?", "Everyone"],
        ["Privacy Policy", "What personal information is handled, and why?", "Everyone"],
        ["Cookie Policy", "What is stored in your browser?", "Visitors"],
        ["Accessibility", "How usable is the site, and where does it fall short?", "Anyone using assistive technology"],
        ["Legal Notices", "Who operates the site and owns its content?", "Rights holders and readers"],
        ["Disclaimer", "What should not be relied upon?", "Readers and customers"],
        ["Licenses", "Which third-party material is used, and on what terms?", "Developers and reviewers"],
        ["Data Processing Agreement", "How is data handled on a company's behalf?", "Company customers"],
      ] },
      { kind: "prose", heading: "Why nothing is in force", paragraphs: [
        "The product is in development, the operating legal entity has not been published and no lawyer-approved text exists. [Placeholder: legal entity and governing jurisdiction].",
        "Publishing outlines early makes the open decisions visible. It does not create a contract between you and anyone.",
      ] },
      { kind: "cards", heading: "Reading paths by role", items: [
        ["Booking as a customer", "Start with Terms and Privacy, then read the individual consultant's cancellation policy."],
        ["Offering consultations", "Terms and Disclaimer matter most, alongside your own professional obligations."],
        ["Running a company account", "Add the Data Processing Agreement and ask who controls which data."],
        ["Reviewing for procurement", "Read all of them, then note every placeholder as an open item."],
      ] },
      { kind: "steps", heading: "How a draft is expected to become final", items: [
        ["Decide the facts", "Entity, countries, providers, fees and retention periods are settled."],
        ["Draft the text", "Qualified legal advisers turn each outline into wording."],
        ["Check against the product", "Statements are compared with what the software actually does."],
        ["Publish with a date", "The final version states when it takes effect and how changes are announced."],
      ] },
      { kind: "list", heading: "Decisions still open across several documents", intro: "These recur in more than one outline:", items: [
        "Operating entity and registered details",
        "Governing law and dispute forum",
        "Payment providers and settlement model",
        "Data hosting locations and retention periods",
        "Contact route for legal and privacy requests",
      ] },
      { kind: "prose", heading: "How to read a placeholder", paragraphs: [
        "Square brackets marked as a placeholder show a fact or decision that is missing. They are not defaults, and nothing should be inferred from the subject they name. A placeholder about fees, for example, does not mean fees will be charged or waived.",
        "Where an outline describes how the software is designed to behave, that too can change before release. The final documents will need to be read afresh rather than assumed to match these headings.",
      ] },
    ],
    faqs: [
      ["Which document should a worried customer open first?", "Open the Privacy Policy outline if the concern is about your details, and the Terms outline if it is about money or cancellation. Neither can settle a real dispute yet, because both are unfinished and no booking service is operating."],
      ["Can I rely on these pages?", "No. They are outlines awaiting review and should not be treated as binding or complete."],
      ["Will a consultant's own terms also apply?", "Consultant cancellation and refund policies are part of the design. How they sit with platform terms is still to be written."],
      ["Are earlier versions kept?", "There are no final versions yet. An archive practice is undecided: [Placeholder: version history]."],
      ["Where do I send a legal notice?", "No address has been published: [Placeholder: legal notices address]."],
    ],
    related: ["/legal/terms-and-conditions", "/legal/privacy-policy", "/trust-center"],
  },

  "/legal/terms-and-conditions": {
    title: "Terms and Conditions", heading: "Terms and Conditions: the outline",
    description: "Draft outline of BookACall's Terms and Conditions: accounts, bookings, payment, cancellation and liability topics. Not in force.",
    notice: DRAFT("Terms and Conditions"),
    lead: "Final terms will set out the bargain between the platform, consultants, companies and customers. This outline shows the clauses expected and the decisions each still needs.",
    sections: [
      { kind: "cards", heading: "Who the terms must address", items: [
        ["Customers", "People who book, possibly without ever creating an account."],
        ["Consultants", "People who publish services, prices, availability and policies."],
        ["Companies", "Organisations that invite members and may receive consultation revenue."],
        ["Operator", "The entity running the platform: [Placeholder: legal entity]."],
      ] },
      { kind: "table", heading: "Clause map", columns: ["Clause", "Will cover", "Open point"], rows: [
        ["Eligibility and accounts", "Who may register and keeping credentials safe", "[Placeholder: minimum age]"],
        ["The consultation contract", "Whether it is between customer and consultant, company or operator", "[Placeholder: contracting party]"],
        ["Booking formation", "A booking is intended to be confirmed only after verified payment", "[Placeholder: treatment of late payments]"],
        ["Fees", "Price, tax, booking fee and any platform commission", "[Placeholder: fees and commission]"],
        ["Cancellation and refunds", "Consultant policies and platform minimums", "[Placeholder: refund rules]"],
        ["Liability", "Limits and exclusions permitted by law", "[Placeholder: liability terms]"],
        ["Law and disputes", "Which courts or process apply", "[Placeholder: governing law]"],
      ] },
      { kind: "list", heading: "Conduct rules likely to be needed", intro: "The acceptable use section is expected to deal with:", items: [
        "False or misleading profile claims, including experience and qualifications",
        "Offering services the consultant is not permitted to provide",
        "Harassment or abuse before, during or after a session",
        "Recording a session without the required consent",
        "Attempting to reach another company's or customer's data",
        "Misusing booking holds to block someone's calendar",
      ] },
      { kind: "prose", heading: "A situation the clauses must resolve", paragraphs: [
        "Suppose a customer pays for a session and the consultant cancels the same morning. The terms will need to say whether the full amount returns, who bears gateway charges, and how long the refund may take.",
        "The design records cancellation and refund separately, which keeps the history clear. It does not by itself decide who is owed what; the written policy must do that.",
      ] },
      { kind: "steps", heading: "Questions to ask when the final text appears", items: [
        ["Who am I contracting with?", "Identify the party for the platform service and for the session."],
        ["What can end my access?", "Look for suspension and termination grounds and any notice given."],
        ["What happens to money?", "Follow a payment from checkout through refund or settlement."],
        ["How are changes announced?", "Check how updates reach you and when they apply to existing bookings."],
      ] },
      { kind: "prose", heading: "Missed sessions and changes of plan", paragraphs: [
        "A No Show status is planned, but a status is only a record. The terms must say how long each side is expected to wait, what evidence counts if they disagree and whether any money is returned: [Placeholder: attendance rules].",
        "Rescheduling needs similar clarity. The design rechecks availability for every new time, while the written rules have to settle how late a change may be requested, how many are allowed and what happens when no suitable slot exists.",
        "Technical failure is a further case. A dropped connection or a meeting link that never works is nobody's cancellation in the ordinary sense, so the clause should describe how responsibility is judged.",
      ] },
    ],
    faqs: [
      ["Do these terms apply to me today?", "No. They are not in force, and there is no live service to use under them."],
      ["Can a consultant add their own conditions?", "Cancellation policies are part of the profile design. The limits on other conditions are undecided: [Placeholder: consultant terms]."],
      ["Will consumer protection rights be removed?", "Nothing has been drafted. Final wording will need to respect rights that law does not allow to be waived."],
      ["Who handles disputes?", "The specification gives the platform administrator a role in disputes and refund requests; the formal process is not written."],
    ],
    related: ["/legal/privacy-policy", "/legal/disclaimer", "/legal"],
  },

  "/legal/privacy-policy": {
    title: "Privacy Policy", heading: "Privacy Policy: what it will need to explain",
    description: "Draft outline of BookACall's Privacy Policy: data collected when booking, who sees it, retention and rights. Not in force.",
    notice: DRAFT("Privacy Policy"),
    lead: "A booking carries personal details, sometimes sensitive ones in the description box. This outline lists what the final policy must say about them.",
    sections: [
      { kind: "table", heading: "Information the design handles", columns: ["Category", "Examples", "Purpose in the design"], rows: [
        ["Booking details", "Name, email, mobile number and country code", "Arranging and confirming the session"],
        ["Discussion context", "Topic, description, questionnaire answers", "Letting the consultant prepare"],
        ["Profile content", "Photo, biography, expertise, languages, links", "Showing a booking page"],
        ["Payment records", "Transaction identifier, amount, currency, status", "Accounting, refunds, reconciliation"],
        ["Calendar data", "Busy periods and created events", "Preventing double bookings"],
        ["Security records", "Sessions and audit log entries", "Protecting accounts and tracing actions"],
      ] },
      { kind: "cards", heading: "Who may see what", items: [
        ["The consultant", "Customer information needed for their own bookings."],
        ["Company administrators", "Records of their own company only, according to role."],
        ["Platform administrator", "Central visibility, which the policy must explain and limit."],
        ["Providers", "Payment, calendar, meeting and messaging services receive what their task requires."],
      ] },
      { kind: "prose", heading: "Commitments already in the design", paragraphs: [
        "Card numbers and security codes are not to be stored. Private calendar descriptions are never to be shown to customers, and calendar access tokens are to be encrypted.",
        "These are intentions for the software. The final policy must be checked against what is actually built before repeating them as fact.",
      ] },
      { kind: "list", heading: "Sections still to be written", intro: "Each of these needs a decision first:", items: [
        "Identity and contact of the data controller: [Placeholder: controller details]",
        "Legal bases for each use: [Placeholder: lawful bases]",
        "Retention periods by category: [Placeholder: retention schedule]",
        "Storage locations and international transfers: [Placeholder: hosting regions]",
        "Named service providers: [Placeholder: sub-processor list]",
        "How to exercise access, correction and deletion rights: [Placeholder: request process]",
        "Treatment of children's data: [Placeholder: age rules]",
      ] },
      { kind: "prose", heading: "A hypothetical request to think through", paragraphs: [
        "A former customer asks for all their details to be erased. Some items, such as payment records, may have to be kept for legal or accounting reasons, while a free-text description of a business problem may not.",
        "The final policy should say which is which, who decides when a company is involved, and what the customer is told. Applicable privacy law differs between operating regions, so this needs legal advice.",
      ] },
      { kind: "steps", heading: "Sharing less when you book", intro: "Habits that will help whatever the final wording says:", items: [
        ["Describe, do not disclose", "Say what kind of problem you have without naming clients, colleagues or account numbers."],
        ["Answer what is needed", "Leave optional questionnaire fields empty if they do not help the session."],
        ["Agree before sending files", "Settle confidentiality with the consultant before sharing documents."],
        ["Guard your booking link", "Anyone holding the secure link may be able to view the booking, so do not forward it."],
      ] },
    ],
    faqs: [
      ["Can a consultant reuse my email for marketing?", "The outline does not permit or forbid it yet. The final policy and terms need to say whether booking details may be used for anything beyond the session, and how consent would be asked for and withdrawn."],
      ["Is my information being collected for bookings now?", "No bookings are being taken. This page describes planned handling and is not a record of current processing."],
      ["Will my data be sold?", "No statement has been adopted. The final policy must answer this directly: [Placeholder: position on sale and sharing]."],
      ["Will sessions be recorded or transcribed?", "Transcription appears only as a roadmap idea, subject to consent. It is not part of the first release plan."],
      ["Which law applies?", "The target markets include India and the UAE as well as global users. Which laws apply is for legal review."],
    ],
    related: ["/legal/cookie-policy", "/legal/data-processing-agreement", "/trust-and-support/privacy-overview"],
  },

  "/legal/cookie-policy": {
    title: "Cookie Policy", heading: "Cookies and browser storage, in outline",
    description: "Draft outline of BookACall's Cookie Policy: categories of browser storage a booking site may need and open choices.",
    notice: DRAFT("Cookie Policy"),
    lead: "The final Cookie Policy will name each item stored in your browser. No such inventory has been confirmed yet, so this outline describes categories and the choices still open.",
    sections: [
      { kind: "prose", heading: "What this page does not claim", paragraphs: [
        "It does not state that any particular cookie is set, that analytics or advertising tools are used, or that they are absent. An inventory has to be taken from the finished site: [Placeholder: verified cookie list].",
        "Cookies are small files a site asks your browser to keep. Related methods, such as local storage, will also need to be covered.",
      ] },
      { kind: "table", heading: "Categories the final policy is likely to use", columns: ["Category", "Possible use on a booking product", "Choice expected"], rows: [
        ["Strictly necessary", "Keeping a consultant signed in and protecting forms", "Usually not optional"],
        ["Preferences", "Remembering a light or dark theme or chosen timezone", "[Placeholder: consent approach]"],
        ["Measurement", "Understanding which pages are used", "[Placeholder: whether used]"],
        ["Marketing", "Tracking campaigns", "[Placeholder: whether used]"],
        ["Third party", "Items set by a hosted checkout or embedded service", "Depends on the provider chosen"],
      ] },
      { kind: "cards", heading: "Places where third parties could appear", items: [
        ["Payment checkout", "A provider's hosted page may set its own storage under its own policy."],
        ["Google sign-in", "Signing up with Google involves Google's pages."],
        ["Embedded widget", "A booking widget on another website raises the question of whose policy covers what."],
      ] },
      { kind: "list", heading: "What each entry in the final list should give", intro: "A useful inventory states, for every item:", items: [
        "Its name as seen in the browser",
        "Who sets it",
        "What it is for, in plain words",
        "How long it lasts",
        "Whether it can be refused and what stops working if so",
      ] },
      { kind: "steps", heading: "Controlling storage yourself", intro: "Browser controls work regardless of any site's policy:", items: [
        ["Inspect", "Open your browser's site settings to see what a site has stored."],
        ["Clear", "Delete stored data for one site without clearing everything."],
        ["Restrict", "Block third-party cookies if you prefer, then check that checkout still works."],
        ["Review", "Revisit settings after a browser update or on a new device."],
      ] },
      { kind: "prose", heading: "An edge case for embedded booking", paragraphs: [
        "Picture a customer booking through a widget on a consultant's own website with third-party cookies blocked. The final product and policy need to say whether the booking still completes, and offer a direct link if it does not.",
      ] },
      { kind: "prose", heading: "Choices the operator still has to make", paragraphs: [
        "The shortest policy comes from storing the least. Each optional tool added to the site brings a new entry to the list, a possible consent question and another party whose practices need checking.",
        "Decisions to record before drafting include whether to measure usage at all, how long a sign-in should last, whether a visitor's chosen timezone is remembered and how a refusal is honoured on later visits: [Placeholder: storage decisions].",
      ] },
    ],
    faqs: [
      ["Do emails from the platform use tracking images?", "Nothing has been decided about measuring whether messages are opened. If it is done, the final policy should say so alongside the browser storage, since readers reasonably expect both to be explained."],
      ["Is there a consent banner?", "No decision has been made about one. It depends on what is eventually stored and on applicable law."],
      ["Will refusing optional storage stop me booking?", "The aim should be that it does not, but this is not yet confirmed in a built product."],
      ["Does clearing cookies cancel a booking?", "A booking is a server record, so clearing your browser is not a cancellation. Keep your secure link, since the browser may not remember it."],
      ["How will changes to the list be shown?", "[Placeholder: update and notification practice]."],
    ],
    related: ["/legal/privacy-policy", "/legal", "/trust-and-support/data-protection"],
  },

  "/legal/accessibility": {
    title: "Accessibility", heading: "Accessibility: intentions and unknowns",
    description: "Draft outline of BookACall's accessibility statement: design goals, booking tasks to test and what has not been assessed.",
    notice: DRAFT("accessibility statement"),
    lead: "Booking a call should not depend on using a mouse or seeing colour. No accessibility assessment has been published, so this page claims no conformance level.",
    sections: [
      { kind: "prose", heading: "What can be said now", paragraphs: [
        "The specification asks for accessible forms, a responsive mobile-first layout, light and dark themes and a simple booking process. Those are requirements to build towards, not test results.",
        "A conformance target and audit outcome will be added only after they exist: [Placeholder: target standard and assessment results].",
      ] },
      { kind: "table", heading: "Booking tasks that need testing", columns: ["Task", "What should work"], rows: [
        ["Choosing a service", "Name, duration and price read together by a screen reader"],
        ["Picking a date", "Calendar operable by keyboard, with unavailable days announced"],
        ["Picking a time", "Selected slot and timezone stated in text, not colour alone"],
        ["Entering details", "Visible labels and errors tied to the field concerned"],
        ["Paying", "Provider checkout checked too, since it may be outside direct control"],
        ["Managing a booking", "Secure link page usable on a small screen with large text"],
      ] },
      { kind: "cards", heading: "Specific risks for a booking product", items: [
        ["Time pressure", "A slot is held for a limited period. People who need longer must be warned and, where possible, helped."],
        ["Dense calendars", "Month grids can be tiring to navigate; a list of open times is a useful alternative."],
        ["Status messages", "Payment pending and confirmed states must be announced, not just shown."],
        ["Branding", "Company colours must not reduce text contrast below readable levels."],
      ] },
      { kind: "steps", heading: "How a barrier should be handled", intro: "A proposed process for the final statement:", items: [
        ["Report", "A person describes the page, the task and the assistive technology used."],
        ["Offer another way", "Where possible, an alternative route to complete the booking is provided."],
        ["Fix", "The barrier is recorded, prioritised and corrected."],
        ["Tell", "The reporter learns what changed."],
      ] },
      { kind: "list", heading: "Items the final statement must include", intro: "None of these is settled yet:", items: [
        "Reporting channel: [Placeholder: accessibility contact]",
        "Expected reply period: [Placeholder: response time]",
        "Known limitations and planned fixes",
        "Date and method of the latest assessment",
        "Any complaint or enforcement route required by law",
      ] },
      { kind: "prose", heading: "Tips for consultants", paragraphs: [
        "A consultant can help by writing service descriptions in plain language and by asking, in an intake question, whether the customer needs captions, written notes or another arrangement. Whether a meeting tool offers a given aid depends on that tool.",
      ] },
      { kind: "list", heading: "Checks to run before release", intro: "A minimum set of trials for the booking journey, none of which has been reported yet:", items: [
        "Complete a booking using only a keyboard, with focus always visible",
        "Repeat it with a screen reader on a desktop and on a phone",
        "Zoom text well above its default and confirm nothing is cut off",
        "Review both light and dark themes for contrast",
        "Trigger each form error and check that it is explained in words",
        "Include people with disabilities, not only automated scanning tools",
      ] },
    ],
    faqs: [
      ["Are confirmation emails covered too?", "They should be. A readable plain structure, descriptive link text and the date and time written out in words belong in the same testing as the web pages."],
      ["Is the site certified as accessible?", "No. No certification or conformance claim is made."],
      ["Can I book by another method if the calendar does not work for me?", "No alternative has been arranged yet. The final statement needs to name one."],
      ["Will keyboard-only use be supported?", "It should be a goal for every booking step, and it still has to be tested."],
      ["Does dark mode make the site accessible?", "It helps some readers, but it is one preference among many and does not replace testing."],
    ],
    related: ["/legal", "/support", "/marketing/customer-booking-experience"],
  },

  "/legal/legal-notices": {
    title: "Legal Notices", heading: "Legal Notices: ownership and identification",
    description: "Draft outline of BookACall's legal notices: operator identity, intellectual property, third-party names and content complaints.",
    notice: DRAFT("legal notices"),
    lead: "Legal notices say who stands behind a site and who owns what appears on it. Several of those facts are not yet published, and they are marked as such here.",
    sections: [
      { kind: "table", heading: "Operator identification", columns: ["Item", "Status"], rows: [
        ["Legal name of operator", "[Placeholder: registered name]"],
        ["Form of entity and registration", "[Placeholder: registration particulars]"],
        ["Registered address", "[Placeholder: registered address]"],
        ["Tax identifiers", "[Placeholder: tax details, where required]"],
        ["Responsible contact", "[Placeholder: legal contact]"],
        ["Production domain", "[Placeholder: confirmed domain]"],
      ] },
      { kind: "cards", heading: "Ownership of material", items: [
        ["Site content", "The final notice will state who holds rights in the text, design and software."],
        ["Consultant content", "Consultants supply photographs and biographies; terms must say what permission they grant."],
        ["Company branding", "Logos and colours uploaded by a company stay a matter between it and the platform terms."],
        ["Trade marks", "No statement of registered marks is made here."],
      ] },
      { kind: "prose", heading: "Names of other products", paragraphs: [
        "Pages on this site mention services such as Google Calendar, Google Meet, Zoom, Razorpay, Stripe and PayPal to describe planned or potential connections. Those names belong to their respective owners.",
        "A mention is not a statement of partnership, endorsement or certification. No payment provider has been selected.",
      ] },
      { kind: "steps", heading: "Raising a content or rights complaint", intro: "The intended outline of a complaint procedure:", items: [
        ["Identify", "Point to the exact page or profile and the material concerned."],
        ["Explain", "State the right you rely on and why you hold it or may act for the holder."],
        ["Substantiate", "Provide enough to let the claim be checked."],
        ["Review", "The operator assesses it and may ask the uploader to respond: [Placeholder: procedure and timelines]."],
      ] },
      { kind: "list", heading: "Notices still to be drafted", intro: "Depending on legal advice, the final page may add:", items: [
        "Permitted copying and linking",
        "Handling of impersonating profiles",
        "Regulatory statements required in a particular country",
        "Where formal documents must be served",
      ] },
      { kind: "prose", heading: "A hypothetical impersonation", paragraphs: [
        "Someone finds a profile using their photograph that they did not create. The finished procedure should let them report it without an account, restrict the page while it is checked and record the actions taken. None of this reporting flow is available yet.",
      ] },
      { kind: "prose", heading: "Platform, company and consultant are not the same", paragraphs: [
        "The design hosts pages for companies and for independent consultants. A company page or profile identifies who is offering time, while the operator identification above concerns who runs the underlying platform. The final notice should make that difference obvious on every booking page.",
        "This matters when something goes wrong. A complaint about advice given in a session, a complaint about a company's use of its logo and a complaint about the website itself may each have a different addressee.",
        "Consultants in regulated fields may also have to publish their own identification or registration details. Where they would place these on a profile has not been decided: [Placeholder: consultant disclosures].",
      ] },
    ],
    faqs: [
      ["Where will country-specific statements appear?", "That has not been chosen. They could sit on this page or in separate notices for particular regions, depending on what legal advice requires."],
      ["Which company operates BookACall?", "It has not been published: [Placeholder: operating entity]."],
      ["May I link to a consultant's booking page?", "Sharing booking links is central to the design. Formal linking rules are still to be written."],
      ["May I copy text from this site?", "No licence to copy is granted by this outline. The final notice will set out what is allowed."],
      ["Does a listed consultant have the platform's endorsement?", "No endorsement is implied. Experience, where shown, is described in the design as optional and self-declared."],
    ],
    related: ["/legal/terms-and-conditions", "/legal/licenses", "/legal"],
  },

  "/legal/disclaimer": {
    title: "Disclaimer", heading: "What not to rely on",
    description: "Draft outline of BookACall's disclaimer: product status, consultant advice, financial and legal topics, and third parties.",
    notice: DRAFT("disclaimer"),
    lead: "A booking platform arranges a conversation; it does not vouch for what is said in it. This outline marks the boundaries the final disclaimer is expected to draw.",
    sections: [
      { kind: "cards", heading: "Four things kept apart", items: [
        ["This website", "Describes a product in development. Features may change or not be delivered as described."],
        ["The platform", "Is designed to handle scheduling, payment and meeting details."],
        ["The consultant", "Gives their own views and carries their own professional responsibilities."],
        ["Other services", "Calendar, meeting and payment providers operate under their own terms."],
      ] },
      { kind: "table", heading: "Sensitive subjects", columns: ["Session topic", "What a customer should understand", "Check yourself"], rows: [
        ["Investment discussion", "Not a promise of returns and not platform advice", "Whether the person may lawfully advise you"],
        ["Legal questions", "A booked call may not create a formal legal engagement", "Qualification and jurisdiction"],
        ["Health or wellbeing", "Not a medical or emergency service", "Seek appropriate professional help"],
        ["Business strategy", "Suggestions carry no guaranteed result", "Your own facts and figures"],
        ["Career mentoring", "No job or promotion is promised", "Relevance of the mentor's experience"],
      ] },
      { kind: "prose", heading: "Profiles and claims", paragraphs: [
        "Biographies, expertise and years of experience are supplied by consultants. The specification treats experience as optional and self-declared, and no verification programme has been defined.",
        "A company affiliation on a profile should not be read as the company guaranteeing the advice given. Final wording on this needs legal review.",
      ] },
      { kind: "list", heading: "Before paying for any session", intro: "Sensible checks a customer can make:", items: [
        "Read the service description and confirm it matches your question",
        "Verify relevant qualifications from an independent source where stakes are high",
        "Read the cancellation policy",
        "Check the duration and whether follow-up is included",
        "Avoid sending confidential documents until confidentiality is agreed",
      ] },
      { kind: "prose", heading: "A hypothetical expectation gap", paragraphs: [
        "A founder books a half hour hoping for a funding commitment and receives general feedback instead. The service name said investment discussion, not investment offer.",
        "Clear descriptions from the consultant and careful reading by the customer prevent most such gaps. A disclaimer cannot repair a misleading listing, and the final terms will need to deal with that separately.",
      ] },
      { kind: "prose", heading: "Availability and accuracy", paragraphs: [
        "No uptime, error-free operation or delivery of reminders is promised. Limits on responsibility, to the extent law permits them, are undecided: [Placeholder: liability wording].",
      ] },
      { kind: "list", heading: "What consultants should state for themselves", intro: "A platform disclaimer does not replace these in a service description:", items: [
        "What the session covers and what it leaves out",
        "Whether it is general discussion or formal professional advice",
        "Any registration or restriction that applies to the field",
        "Conflicts of interest the customer ought to know about",
        "Whether anything is delivered after the call, and by when",
      ] },
    ],
    faqs: [
      ["Do reviews prove that a consultant is good?", "Feedback and ratings are part of the design, but they would reflect individual experiences. They are not a test of qualification, and how reviews are checked or moderated is undecided."],
      ["Is a meeting link a sign that the platform is present?", "No. The session runs on the chosen meeting tool between its participants, and the disclaimer should not suggest that anyone from the platform is listening or supervising."],
      ["Does BookACall check consultants' qualifications?", "No checking process has been defined, so assume none and verify what matters to you."],
      ["Will the platform give financial advice?", "No. The design is for arranging consultations, not for advising on their subject."],
      ["Are earnings promised to consultants?", "No. Publishing a service does not guarantee that anyone books it."],
      ["Does this disclaimer protect a consultant from claims?", "Do not assume so. Consultants should obtain their own advice on terms, insurance and regulation."],
    ],
    related: ["/legal/terms-and-conditions", "/legal/legal-notices", "/solutions/bookacall-for-investment-discussions"],
  },

  "/legal/licenses": {
    title: "Licenses", heading: "Software and content licences",
    description: "Draft outline of BookACall's licences page. No verified third-party licence list is published yet; see what it will contain.",
    notice: DRAFT("licences page"),
    lead: "This page will credit third-party software and material used in the product. A verified list has not been compiled, so none is presented.",
    sections: [
      { kind: "prose", heading: "No list yet, deliberately", paragraphs: [
        "Naming packages and licence types from memory or from plans would risk getting them wrong. The list must be generated from the actual dependencies of each released build and then reviewed: [Placeholder: verified third-party licence list].",
        "The specification recommends a technology stack, but a recommendation is not evidence of what ships or under which terms.",
      ] },
      { kind: "table", heading: "Information each entry should carry", columns: ["Field", "Why it matters"], rows: [
        ["Component name", "Identifies what is being credited"],
        ["Version as shipped", "Licence terms can differ between releases"],
        ["Licence name and text", "Many licences require the text to travel with the software"],
        ["Copyright notice", "Preserves attribution as the author wrote it"],
        ["Source location", "Some terms require that source be offered"],
        ["Changes made", "Certain licences ask that modifications be declared"],
      ] },
      { kind: "cards", heading: "Kinds of material to review", items: [
        ["Libraries", "Direct dependencies and those they pull in."],
        ["Fonts and icons", "Often licensed separately from code."],
        ["Images", "Photographs and illustrations need a recorded right to use."],
        ["Embedded scripts", "Anything delivered to a visitor's browser, including a booking widget."],
      ] },
      { kind: "steps", heading: "How the list is meant to be produced", items: [
        ["Collect", "Read the dependency records of the release being published."],
        ["Verify", "Open the licence files rather than trusting a label alone."],
        ["Resolve", "Replace or clear anything with missing or incompatible terms."],
        ["Publish", "Show the list with the date and release it describes."],
        ["Repeat", "Redo the check when dependencies change."],
      ] },
      { kind: "list", heading: "Other licence questions to be answered", intro: "Separate from third-party credits, the final documents must cover:", items: [
        "What right customers and companies have to use the service",
        "What permission consultants give for their uploaded content",
        "Terms for developers who use the API or embed the widget",
        "Rules for using BookACall's name and visual identity",
      ] },
      { kind: "prose", heading: "For reviewers with a deadline", paragraphs: [
        "If a procurement review needs a software bill of materials, treat it as unavailable. No such document, format or delivery process has been committed to. Record it as an open item and ask again when a release exists.",
      ] },
      { kind: "prose", heading: "A hypothetical gap in the records", paragraphs: [
        "Imagine the review finds an icon set copied into the project with no note of where it came from. A label saying it is free would not be enough, because the permission and any attribution condition could not be checked.",
        "The reasonable outcomes are to trace the original source and its terms, or to replace the icons with material whose licence is on record. Leaving the entry off the list is not one of them.",
        "Provider terms are a separate matter. Connecting to a calendar, meeting or payment service is governed by that provider's agreement, which a list of software licences does not reproduce.",
      ] },
    ],
    faqs: [
      ["How often will the page change?", "No schedule is set. The intention described above is to refresh it when dependencies change."],
      ["Is BookACall open source?", "No open source release has been announced, and no licence for the product's own code is stated here."],
      ["Can I request a licence text now?", "There is no released build to document and no request channel yet."],
      ["Do these licences cover my consultation content?", "No. Rights in your content are a matter for the terms, not for third-party software credits."],
      ["I believe my work is used without credit. What should happen?", "The rights complaint route in Legal Notices is intended for this, once it is established."],
    ],
    related: ["/legal/legal-notices", "/legal", "/legal/terms-and-conditions"],
  },

  "/legal/data-processing-agreement": {
    title: "Data Processing Agreement", heading: "Data Processing Agreement: topics for companies",
    description: "Draft outline of a BookACall Data Processing Agreement for company customers: roles, instructions, security and deletion.",
    notice: DRAFT("Data Processing Agreement"),
    lead: "A company that lets its team take bookings will be putting customer details into a platform. This outline lists what a written processing agreement would need to settle. It cannot be signed.",
    sections: [
      { kind: "table", heading: "Roles to be determined", columns: ["Data situation", "Question for legal review"], rows: [
        ["Customer books a company consultant", "Is the company the controller and the operator its processor?"],
        ["Customer books an independent consultant", "What role does each of the consultant and operator hold?"],
        ["Platform security and audit records", "Does the operator decide purposes of its own?"],
        ["One person in several companies", "Which data belongs to which company relationship?"],
        ["Payment provider processing", "Is the provider a sub-processor or independent for some uses?"],
      ] },
      { kind: "list", heading: "Core clauses expected", intro: "The agreement is likely to need terms on:", items: [
        "Subject matter, duration, nature and purpose of processing",
        "Categories of people and personal data",
        "Acting only on documented instructions",
        "Confidentiality duties of those with access",
        "Appointment of sub-processors and the right to object",
        "Help with requests from individuals",
        "Incident notification",
        "Return or deletion at the end of service",
        "Information and audit rights",
      ] },
      { kind: "cards", heading: "Security measures the design describes", intro: "These would need verification before appearing in an annex.", items: [
        ["Isolation", "Company data separation enforced on the server, not by screen filtering."],
        ["Access", "Role-based permissions, with multi-factor authentication for administrators."],
        ["Protection", "HTTPS, encrypted connection tokens and hashed passwords."],
        ["Traceability", "Audit logging of important administrative actions."],
        ["Recovery", "Backups and recovery procedures."],
      ] },
      { kind: "prose", heading: "Values still blank", paragraphs: [
        "Operator identity: [Placeholder: legal entity]. Sub-processors and locations: [Placeholder: sub-processor schedule]. Notification period for incidents: [Placeholder: notification window].",
        "Transfer safeguards, deletion deadlines, audit arrangements and liability are also open: [Placeholder: remaining commercial and legal terms].",
      ] },
      { kind: "steps", heading: "What a company can prepare now", items: [
        ["Map your data", "List what your consultants would collect, including questionnaire answers."],
        ["Limit it", "Remove questions that you do not need in order to hold the session."],
        ["Set owners", "Decide who in your company handles deletion and access requests."],
        ["List requirements", "Note the laws, retention rules and client promises you must honour."],
      ] },
      { kind: "prose", heading: "A hypothetical departure to plan for", paragraphs: [
        "A consultant leaves a company but keeps a personal profile on the platform. The company's customer records from past sessions should not travel with them by default, yet the consultant's global account is designed to continue.",
        "The agreement should say which records belong to the company relationship, who may still view them, how future bookings are cancelled or reassigned and when deletion happens. The specification supports several memberships for one person, which makes this boundary important to write down.",
        "The same questions arise when a whole company closes its account, with the addition of an export step before anything is removed: [Placeholder: export and deletion procedure].",
      ] },
    ],
    faqs: [
      ["Do independent consultants need this agreement?", "Possibly something like it, depending on the roles legal review assigns. It should not be assumed that only companies with teams have processing obligations to document."],
      ["Can we sign a DPA today?", "No. There is no approved text, operating entity or live processing to attach it to."],
      ["Can we propose our own agreement?", "Whether customer paper will be accepted is undecided: [Placeholder: negotiation policy]."],
      ["Does this outline mean the platform is compliant with a particular law?", "No. No compliance or certification claim is made anywhere in it."],
      ["Will sensitive data be permitted?", "Restrictions have not been written. Companies should avoid collecting it through free-text fields unless terms clearly allow it."],
    ],
    related: ["/legal/privacy-policy", "/trust-and-support/multi-tenant-security", "/legal"],
  },
};

export default pages;
