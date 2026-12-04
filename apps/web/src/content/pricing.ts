import type { PageContent } from "./types.ts";

// Source: Consultation Booking Platform SRS v1.0 (section 20). No prices, rates or limits are stated.
const pages: Record<string, PageContent> = {
  "/pricing": {
    title: "Pricing", heading: "Pricing is not set yet",
    description: "BookACall prices are not yet published. See the proposed tiers, possible charges and the difference from your consultation fee.",
    lead: "We have no price list to show, and we will not guess one. You can still see how charging is expected to be structured.",
    sections: [
      { kind: "table", heading: "Proposed tiers", intro: "These are potential tiers from the specification, not offers you can buy.", columns: ["Tier", "Aimed at", "Price"], rows: [
        ["Free", "Trying the product with limited consultants and bookings", "[Placeholder: price]"],
        ["Professional", "Individual consultants wanting advanced features", "[Placeholder: price]"],
        ["Business", "Companies managing a team", "[Placeholder: price]"],
        ["Enterprise", "Custom integrations and advanced controls", "[Placeholder: price]"],
      ] },
      { kind: "cards", heading: "Two prices that are easy to confuse", items: [
        ["Your consultation price", "What a customer pays to book you. You set it per service, duration and currency."],
        ["Platform charges", "What using BookACall may cost, whether by subscription, commission or fee."],
      ] },
      { kind: "list", heading: "Charging models being supported", intro: "The platform is to be capable of several; that does not mean all will apply to you:", items: [
        "Platform subscription",
        "Commission on each booking",
        "Fixed booking fee",
        "Enterprise subscription",
        "Premium profile features",
        "Custom domain charges",
        "API usage plans",
      ] },
      { kind: "prose", heading: "Costs outside BookACall", paragraphs: [
        "Payment gateways, meeting tools and messaging services have their own terms. Tax may also apply to what you sell. Budget for these separately and confirm them with the provider or your accountant. [Placeholder: publication date for pricing is not set].",
      ] },
      { kind: "prose", heading: "Deciding before prices exist", paragraphs: ["You can still do useful preparation. Note how many people in your organisation would take bookings, how many requests arrive in a typical month and what you would charge for a session in each currency. Those three figures are what you will need to compare any published plan, commission or fee against your own situation."] },
      { kind: "table", heading: "Which pricing page answers your question", columns: ["You want to know", "Where to look"], rows: [
        ["How the four tiers differ", "Plan comparison"],
        ["Whether commission or subscription suits your volume", "Pricing comparison"],
        ["How a per-booking cut might be recorded", "Platform commission plans"],
        ["What a limit on bookings could mean", "Booking limits"],
        ["How a team would be counted", "Team subscription plans"],
      ] },
      { kind: "prose", heading: "A hypothetical checkout, split apart", paragraphs: [
        "A customer books a consultant's 30 minute service and pays the displayed price. From that single payment there may be a gateway charge, tax, and possibly a platform commission or booking fee. What remains goes where the settlement model says. The design stores amount, currency, tax, gateway fee and net amount for each payment so the pieces can be seen separately.",
        "None of those pieces has a published BookACall figure. Prices and commission percentages are required to be configurable instead of written into the software, so the numbers will be a business decision made later.",
      ] },
      { kind: "list", heading: "Before you rely on any figure", intro: "When prices do appear, read them with these checks:", items: [
        "Which currency the platform charge is quoted in",
        "Whether tax is included",
        "What counts as a consultant or a booking",
        "Whether outside provider costs are extra",
      ] },
      { kind: "cards", heading: "Three readers, three next steps", items: [
        ["Working alone", "Draft one service with a price, then read the Professional and Free descriptions."],
        ["Running a team", "List who needs a page and read how team subscriptions raise counting questions."],
        ["Connecting software", "Note which events your systems need and look at API usage plans."],
      ] },
    ],
    faqs: [
      ["Is there a free trial?", "[Placeholder: trial availability and terms]. A Free tier is proposed, which is a different thing from a time-limited trial."],
      ["Will prices differ between India, the UAE and elsewhere?", "[Placeholder: regional pricing]. Those markets are targeted, but no regional price policy has been set."],
      ["Can I buy a plan now?", "No. BookACall is in development and nothing is on sale."],
      ["Will BookACall decide what I charge customers?", "No. Consultants configure their own consultation prices."],
    ],
    related: ["/pricing/plan-comparison", "/pricing/platform-commission-plans", "/pricing/frequently-asked-pricing-questions"],
  },
  "/pricing/free-plan": {
    title: "Free Plan", heading: "A proposed Free tier",
    description: "The proposed BookACall Free plan with limited consultants and bookings: how to judge whether it would be enough for you.",
    lead: "A Free tier is proposed with a limit on consultants and on bookings. The actual numbers have not been decided.",
    sections: [
      { kind: "table", heading: "What is known and unknown", columns: ["Item", "Status"], rows: [
        ["Number of consultants", "[Placeholder: limit]"],
        ["Number of bookings", "[Placeholder: limit and counting period]"],
        ["Transaction commission", "[Placeholder: whether any applies]"],
        ["Included integrations", "[Placeholder: list]"],
        ["Time limit on the plan", "[Placeholder: whether it expires]"],
      ] },
      { kind: "prose", heading: "Who it might suit", paragraphs: [
        "Think of someone testing whether an audience will pay for a call at all: a hypothetical mentor who adds a booking link to one social bio and wants to learn from the first few requests. A company rolling the product out to many staff should expect to look further up the tiers.",
        "Free to use the platform would not necessarily mean free to be paid. A gateway can charge for processing regardless of your BookACall plan.",
      ] },
      { kind: "steps", heading: "How to estimate your fit", items: [
        ["Count consultants", "Include everyone who needs their own booking page."],
        ["Guess monthly bookings", "Use the requests you receive now, and be cautious about assuming all will pay."],
        ["List must-have features", "Note anything you could not launch without."],
        ["Compare once limits exist", "Check your numbers against the published figures."],
      ] },
      { kind: "cards", heading: "Questions to watch for at launch", items: [
        ["At the limit", "Do new bookings stop, queue or trigger an upgrade request?"],
        ["Existing commitments", "Are already confirmed calls unaffected?"],
      ] },
      { kind: "prose", heading: "Protecting your first customers", paragraphs: ["If you start on a free tier, avoid publishing your link more widely than its limits could support. A visitor who cannot book does not know why. Until the behaviour at a limit is confirmed, plan to watch your booking count and decide in advance whether you would upgrade or pause."] },
      { kind: "prose", heading: "A hypothetical trial run", paragraphs: [
        "A mentor wants to know whether followers will pay for 15 minute calls. They publish one service, leave the longer durations switched off, open two evenings a week and add the link to a single profile. After some weeks they review how many people booked, what was asked and whether the sessions fitted the time.",
        "The experiment tells them about demand and their own offer. It tells them nothing about whether a Free tier's limits would hold at a larger scale, which they would check separately once figures exist.",
      ] },
      { kind: "list", heading: "What to record during a first period", intro: "These notes will make the next plan decision easier:", items: [
        "Number of confirmed bookings in each month",
        "How many people asked but did not book",
        "Features you reached for and could not find",
        "Time spent on rescheduling and cancellations",
        "Costs charged by outside providers",
      ] },
      { kind: "table", heading: "Free now versus later needs", columns: ["If your situation becomes", "Consider reading about"], rows: [
        ["More requests than the cap allows", "Upgrading a plan"],
        ["A colleague joining you", "Business tier"],
        ["A wish for extra profile features", "Premium consultant features"],
      ] },
      { kind: "prose", heading: "Leaving the experiment cleanly", paragraphs: [
        "If paid calls turn out not to suit you, hide your profile so no new bookings arrive, deliver or refund the sessions already paid for and remove the link from places you shared it.",
      ] },
    ],
    faqs: [
      ["Is the Free plan meant for companies?", "It is described as limited in consultants and bookings. [Placeholder: whether organisations may use it]."],
      ["Would my booking link change if I upgraded later?", "[Placeholder: link continuity across plans]. Ask before printing the address anywhere hard to change."],
      ["Will the Free plan need a payment card?", "[Placeholder: sign-up requirements]."],
      ["Can paid consultations be sold on the Free plan?", "[Placeholder: whether taking customer payments is included]. This has not been specified."],
    ],
    related: ["/pricing/booking-limits", "/pricing/professional-plan", "/pricing/upgrade-plan"],
  },
  "/pricing/professional-plan": {
    title: "Professional Plan", heading: "Proposed Professional tier for individuals",
    description: "The proposed Professional plan targets individual consultants wanting advanced features. Price and contents are not decided.",
    lead: "Professional is described in one line: individual consultants and advanced features. Here is how to think about it before details exist.",
    sections: [
      { kind: "cards", heading: "The person it is aimed at", items: [
        ["Independent consultant", "Sells their own time and keeps their own calendar."],
        ["Coach or mentor", "Offers several services at different lengths."],
        ["Specialist with a day job", "Opens limited hours and needs caps to protect them."],
      ] },
      { kind: "list", heading: "Capabilities an individual would use", intro: "These are product features in the plan for BookACall as a whole. Which tier includes each is [Placeholder: feature allocation].", items: [
        "A personal booking link and public profile",
        "Separate prices for each service and duration",
        "Calendar conflict checks",
        "Automatic Meet or Zoom links",
        "Custom booking questions",
        "Earnings and booking views",
      ] },
      { kind: "prose", heading: "Weighing a subscription as one person", paragraphs: [
        "A fixed subscription costs the same in a quiet month as in a busy one. Before choosing, estimate how many paid sessions you would need to cover it at your own rate. Do the sum with real figures once a price is published, and include gateway charges and tax. No level of bookings or income is implied by any plan.",
      ] },
      { kind: "table", heading: "Details awaiting decision", columns: ["Question", "Answer"], rows: [
        ["Monthly price", "[Placeholder: amount and currency]"],
        ["Annual option", "[Placeholder: availability]"],
        ["Trial", "[Placeholder: availability]"],
        ["Commission alongside subscription", "[Placeholder: policy]"],
      ] },
      { kind: "cards", heading: "Signs you may not need it", items: [["Occasional calls", "A few sessions a year may not justify any subscription."], ["Team purchase", "If your employer manages bookings, a company plan may cover you."], ["Unclear offer", "Settle what you sell before paying for extra features."]] },
      { kind: "steps", heading: "A break-even check using your own numbers", intro: "Letters stand in for figures nobody has published or chosen for you:", items: [
        ["Take your session price R", "Use the service you expect to sell most."],
        ["Subtract per-sale costs K", "Gateway charge, tax you must pass on and any platform cut."],
        ["Find the subscription S", "[Placeholder: Professional price], in the same currency."],
        ["Divide S by R minus K", "The result is the number of paid sessions that covers the plan."],
        ["Compare with real demand", "Set it against requests you actually receive, not hoped for."],
      ] },
      { kind: "prose", heading: "A hypothetical specialist", paragraphs: [
        "An architect with a full-time job opens four hours on Saturdays. Their ceiling is set by those hours, so a daily maximum, buffers and a notice period matter more to them than volume features. Before paying for a plan they should confirm it includes the controls they depend on, and check their employment terms allow paid outside consulting.",
        "Their costs outside the plan, such as a meeting tool subscription if they need one, belong in the same calculation.",
      ] },
      { kind: "list", heading: "Confirm these in the written plan terms", intro: "For one person, small clauses can matter a great deal:", items: [
        "How long you are committed once you subscribe",
        "What notice you get before a price change",
        "Whether your data can be exported if you leave",
        "What happens to confirmed sessions if payment for the plan fails",
      ] },
    ],
    faqs: [
      ["Can I pause the plan during a break?", "[Placeholder: pausing]. Hiding your profile stops public bookings, but no effect on charges is described."],
      ["Which currency would I be billed in?", "[Placeholder: subscription billing currency]. It is a separate matter from the currencies you charge your own customers."],
      ["Can I move from Professional to a company plan later?", "Your user account is designed to support company memberships without being duplicated. [Placeholder: billing treatment of such a move]."],
      ["Is Professional required to set paid prices?", "[Placeholder: tier requirements for paid services]."],
    ],
    related: ["/pricing/free-plan", "/pricing/premium-consultant-features", "/pricing/business-plan"],
  },
  "/pricing/business-plan": {
    title: "Business Plan", heading: "Proposed Business tier for company teams",
    description: "The proposed Business plan covers company and team management. See what an administrator should evaluate before it launches.",
    lead: "Business is the proposed tier for company and team management. It would be bought by someone responsible for other people's booking pages.",
    sections: [
      { kind: "table", heading: "Administrator jobs the product is designed for", columns: ["Job", "Detail"], rows: [
        ["Bring people in", "Email invitations, roles and departments"],
        ["Control presence", "Profile visibility and optional approval"],
        ["Handle money settings", "Company payment configuration and default currency"],
        ["Present one identity", "Logo and brand colours"],
        ["Oversee activity", "Bookings, payment reports and team performance"],
      ] },
      { kind: "steps", heading: "Evaluating it for your company", items: [
        ["Choose pilot members", "Begin with people who already receive consultation requests."],
        ["Agree the revenue model", "Decide whether the company or another approved party collects."],
        ["Write policies", "Set cancellation, refund and approval rules."],
        ["Estimate headcount", "Pricing may depend on it; [Placeholder: billing unit]."],
      ] },
      { kind: "prose", heading: "Isolation matters to buyers", paragraphs: [
        "The platform serves many companies at once. A company administrator is to see only their own company's users, bookings, payments, reports and settings, enforced on the server side and not by hiding things on screen.",
        "Price, included seats and booking allowances are all unset. [Placeholder: Business plan price and allowances].",
      ] },
      { kind: "cards", heading: "Ask before committing", items: [
        ["Departures", "What happens to a seat and its history when someone leaves?"],
        ["Shared people", "How is a consultant in two companies counted?"],
      ] },
      { kind: "prose", heading: "Where the value should be checked", paragraphs: ["For a company, the comparison is with the time staff now spend replying to requests, agreeing times, chasing payment and sending links. Count that honestly for a typical month. It will tell you more than a feature list, and it gives you something concrete to review after a pilot. No saving is promised or estimated here."] },
      { kind: "list", heading: "A pilot acceptance checklist", intro: "Agree these results before calling a pilot successful:", items: [
        "An invited colleague reached an enabled consultation page",
        "A customer paid and both sides were notified",
        "An administrator found that booking in company reports",
        "A refund appeared as its own record",
        "An export opened correctly in the tool finance uses",
        "Nobody saw information belonging to another company",
      ] },
      { kind: "prose", heading: "A hypothetical buyer's concern", paragraphs: [
        "The head of operations at a firm worries that two directors also advise elsewhere. The design lets one person hold memberships in several companies without duplicate accounts, with visibility and permissions controlled by each company. What the firm still has to ask is how such a person is counted for billing, and which company's payment settings apply to a given service.",
      ] },
      { kind: "table", heading: "Who in your organisation should weigh in", columns: ["Person", "Question they should answer"], rows: [
        ["Finance", "Which merchant account collects, and how are shares reported?"],
        ["HR or operations", "Who is invited, and what happens when they leave?"],
        ["Marketing", "How should company pages and signatures present the team?"],
        ["IT", "Which calendars, meeting accounts and websites are involved?"],
      ] },
      { kind: "prose", heading: "Policies to settle before purchase", paragraphs: [
        "Decide whether prices are each consultant's own choice or need internal agreement, whether sessions happen in working hours, and how customer details may be used. Software cannot settle these for you, and disagreements tend to surface after the first paid booking if they are left open.",
      ] },
    ],
    faqs: [
      ["Can profiles be checked before they go live?", "A company can turn on approval, so an administrator accepts or rejects consultant profiles."],
      ["Is there a trial for companies?", "[Placeholder: business evaluation or trial terms]."],
      ["Does the company see every consultant's earnings?", "Company payment reports are part of the administrator role, limited to that company's data."],
      ["Is department-level permission included?", "Department assignment is described for invitations. Department-level permissions are listed among future enterprise features."],
    ],
    related: ["/pricing/team-subscription-plans", "/pricing/enterprise-plan", "/business/company-management"],
  },
  "/pricing/enterprise-plan": {
    title: "Enterprise Plan", heading: "Proposed Enterprise tier and its roadmap items",
    description: "The proposed Enterprise plan: custom integrations and advanced controls, with SSO, custom domains and more on the roadmap.",
    lead: "Enterprise is proposed for organisations that need custom integrations and advanced controls. Several features often linked with that label are future work.",
    notice: "SSO, custom domains and other enterprise features are roadmap items. They are not available and have no release date.",
    sections: [
      { kind: "table", heading: "Planned core versus roadmap", columns: ["Need", "Standing"], rows: [
        ["Role-based access control", "Core design"],
        ["Company data isolation", "Core design"],
        ["Audit logging of important actions", "Core design"],
        ["APIs and webhooks", "Core design, ecosystem phase"],
        ["Single sign-on", "Roadmap"],
        ["Custom domains", "Roadmap"],
        ["Centralised billing and department permissions", "Roadmap"],
        ["Advanced analytics and enterprise audit reports", "Roadmap"],
      ] },
      { kind: "prose", heading: "What this means for procurement", paragraphs: [
        "If a roadmap item is mandatory in your organisation, treat it as a blocker until it is delivered, not as something to be assumed from a plan name. This page makes no statement about certifications or regulatory compliance; ask for evidence of anything your policy requires.",
        "A hypothetical group of companies that insists on single sign-on could still study the core design now, while recording that it cannot approve a rollout on that basis yet.",
      ] },
      { kind: "table", heading: "Security items to verify", intro: "These appear in the security requirements; ask to see each demonstrated:", columns: ["Requirement", "A useful test"], rows: [
        ["Multi-factor sign-in for administrators", "Try signing in with a password alone"],
        ["Tenant isolation", "Request another company's record with your own account"],
        ["Webhook validation", "Send an event with a wrong signature"],
        ["Backup and recovery", "Ask for the restore procedure and when it was last exercised"],
      ] },
      { kind: "list", heading: "Bring these to a first discussion", intro: "They help define a custom scope:", items: [
        "Number of companies and consultants",
        "Systems that must exchange data",
        "Who should collect customer payments",
        "Countries and currencies involved",
        "Security review requirements",
      ] },
      { kind: "prose", heading: "Custom integrations", paragraphs: ["Custom work is the part of this tier that most needs writing down. State which system holds the master record of staff, which events must reach your finance tools and who maintains each connection after delivery. The planned APIs and webhooks are the intended starting point, and anything beyond them should be scoped, priced and accepted separately.", "Ask also how changes to your own systems would be handled once the integration is running."] },
      { kind: "cards", heading: "Who should join the evaluation", items: [["Security reviewer", "Checks access control and data handling against your policy."], ["Finance", "Confirms who collects, invoices and reconciles."]] },
      { kind: "steps", heading: "A staged route to adoption", intro: "A cautious sequence for a large organisation:", items: [
        ["Map requirements", "Mark each as core design, roadmap or unknown."],
        ["Review settlement", "Agree with finance which entity collects in each country."],
        ["Pilot one company", "Use real roles and a limited group of consultants."],
        ["Test integrations", "Check events reach internal systems and repeats cause no duplicates."],
        ["Decide on rollout", "Approve only against what was demonstrated."],
      ] },
      { kind: "prose", heading: "When a smaller tier would do", paragraphs: [
        "Size alone does not make an organisation an Enterprise case. A company with many consultants but no bespoke connections or advanced control needs may be served by the proposed Business tier, subject to limits that are still unpublished. Write down the specific requirement that pushes you upward. If you cannot name one, compare Business first and keep the Enterprise conversation for the point where a real gap appears.",
        "Record who inside your organisation confirmed each requirement, so it can be rechecked later.",
      ] },
    ],
    faqs: [
      ["Can our own developers connect internal systems?", "APIs and webhook events are planned, protected by authentication, authorisation, validation and rate limits."],
      ["Where will data be hosted?", "[Placeholder: hosting provider and region]. The specification asks for suitable cloud hosting without naming a location."],
      ["Whom do I contact about Enterprise?", "[Placeholder: sales contact]."],
      ["Does Enterprise include a service level agreement?", "[Placeholder: support and service level terms]. None has been defined."],
    ],
    related: ["/pricing/enterprise-pricing", "/pricing/custom-domain-plans", "/business/enterprise-consultation-management"],
  },
  "/pricing/subscription-management": {
    title: "Subscription Management", heading: "Managing your platform subscription",
    description: "How starting, changing and cancelling a BookACall platform subscription is expected to work, and what is still undefined.",
    lead: "This page is about your subscription to BookACall itself, not recurring consultations sold to your customers.",
    sections: [
      { kind: "cards", heading: "Records in the design", items: [
        ["Subscription plans", "The tiers the platform administrator configures."],
        ["Company subscriptions", "Which plan a company is on."],
        ["Audit logs", "A trail of important administrative actions."],
      ] },
      { kind: "steps", heading: "A likely life cycle", intro: "An outline only; the rules at each point are not specified.", items: [
        ["Choose a plan", "Pick the tier that matches your team."],
        ["Start", "[Placeholder: start and trial rules]."],
        ["Renew", "[Placeholder: renewal period and notice]."],
        ["Change", "Move up or down as needs shift."],
        ["Cancel", "[Placeholder: effect and timing]."],
      ] },
      { kind: "list", heading: "Things to confirm before cancelling anything", intro: "Whatever the final rules, check:", items: [
        "Future confirmed consultations and who will deliver them",
        "Refunds still pending",
        "Reports, invoices and receipts you need to export",
        "Booking links published in signatures, cards and websites",
        "Connected calendar and meeting accounts",
      ] },
      { kind: "prose", heading: "Not to be confused", paragraphs: [
        "Monthly mentorship and other subscription consultations that you might sell to clients are a separate roadmap idea. Managing your platform plan does not give you a way to bill customers repeatedly.",
      ] },
      { kind: "prose", heading: "Choosing an owner", paragraphs: ["Name one person who is responsible for the plan and one backup. Subscriptions tied to a departed employee's inbox are a common source of trouble with any software. The owner should know which plan is active, how many people rely on it, when it renews once renewal rules exist, and which published booking links would be affected by a change. Keep that note somewhere the backup can find it."] },
      { kind: "table", heading: "Events that should prompt a review", columns: ["Event", "Question to ask about the plan"], rows: [
        ["Several people join", "Does the current tier still cover the headcount?"],
        ["A consultant leaves", "Is the company still paying for them?"],
        ["A new integration goes live", "Does API use fall under a separate plan?"],
        ["Demand drops for a season", "Is a smaller tier available and practical?"],
      ] },
      { kind: "prose", heading: "A hypothetical handover", paragraphs: [
        "The colleague who set up a company's subscription moves to another role. Their successor first needs the right permissions, then a list of the active plan, members with consultation enabled and places where booking links are published. Doing the handover before access is removed avoids a plan nobody can manage.",
        "Because important administrative actions are to be audit logged, a later question about who changed something should have a trail to consult.",
      ] },
      { kind: "list", heading: "A short subscription record to keep", intro: "One page of notes prevents most confusion:", items: [
        "Plan name and the date it started",
        "Person responsible and their backup",
        "Terms accepted, saved as a copy",
        "Changes made, with the reason for each",
        "Next date on which you intend to review it",
      ] },
      { kind: "prose", heading: "Before moving to a smaller plan", paragraphs: [
        "A downgrade can matter as much as a cancellation. Check which members, features or integrations the smaller tier would no longer cover, and tell affected consultants first. How excess members or data are treated has not been decided: [Placeholder: downgrade handling].",
      ] },
    ],
    faqs: [
      ["Can I manage the subscription from the booking dashboard?", "[Placeholder: location of subscription settings]. Commercial billing management belongs to the final development phase."],
      ["Does cancelling the plan cancel booked calls?", "[Placeholder: effect on confirmed bookings]. Do not assume either outcome; ask before cancelling."],
      ["Who in a company can change the subscription?", "[Placeholder: roles with billing permission]. Plan configuration itself belongs to the platform super admin."],
      ["What happens to my data after cancellation?", "[Placeholder: retention and export policy]."],
    ],
    related: ["/pricing/upgrade-plan", "/pricing/billing-management", "/pricing/saas-billing"],
  },
  "/pricing/saas-billing": {
    title: "SaaS Billing", heading: "Platform billing and consultation money",
    description: "How BookACall separates charges for the software from consultation payments, fees, commissions and refunds in its records.",
    lead: "Two money flows run through a product like this. Keeping them apart is essential for anyone doing the accounts.",
    sections: [
      { kind: "table", heading: "Two flows", columns: ["", "Software charges", "Consultation payments"], rows: [
        ["Payer", "Consultant or company using BookACall", "Customer booking a session"],
        ["Payee", "Platform operator", "Depends on the settlement model"],
        ["Basis", "Plan, usage or add-on", "Service price for a duration and currency"],
        ["Where they meet", "Commission or booking fee may be taken from a sale", "The ledger records the split"],
      ] },
      { kind: "prose", heading: "Ledger readiness", paragraphs: [
        "The architecture is to keep a ledger prepared for commissions, platform fees, refunds and future payouts. Amounts are stored with an explicit currency code, as precise decimals or minor units, so rounding errors do not creep in.",
        "Subscription-based monetisation is described as a future capability, and commercial billing management falls in the last development phase.",
      ] },
      { kind: "cards", heading: "Accounting points to raise", items: [
        ["Tax", "Which party issues which invoice, and what tax appears on it."],
        ["Gateway fee", "Who bears the processing charge on a sale."],
        ["Refunds", "Whether platform fees are returned when a customer is refunded."],
      ] },
      { kind: "list", heading: "Open decisions", intro: "None of these is settled:", items: [
        "[Placeholder: billing currency for platform charges]",
        "[Placeholder: invoice cycle]",
        "[Placeholder: accepted payment methods for subscriptions]",
        "[Placeholder: handling of failed subscription payments]",
      ] },
      { kind: "prose", heading: "A hypothetical month", paragraphs: ["Suppose a company holds a plan and its consultants complete several paid sessions. The books would show the platform charge as a company expense, each consultation as a separate sale with its own gateway fee and tax treatment, and any refunds as their own entries. Netting all of these into one figure would hide what actually happened and make reconciliation difficult."] },
      { kind: "steps", heading: "Reconciling a period", intro: "A sensible routine once real transactions exist:", items: [
        ["Export bookings and payments", "CSV, Excel and PDF report exports are planned."],
        ["Match gateway references", "Each payment stores the gateway's transaction identifier."],
        ["Separate by currency", "Never add INR, AED and USD into one total."],
        ["List refunds on their own", "A cancelled booking is not proof money was returned."],
        ["Check platform charges", "Compare them with the plan and any commission terms."],
      ] },
      { kind: "prose", heading: "Who receives the sale changes the books", paragraphs: [
        "Under the settlement models in the design, revenue may go to the company, to a central platform, or to a consultant through an approved connected account. Each arrangement changes who records the sale and who owes whom afterwards. Settle that with your accountant before the first booking, not at year end.",
      ] },
      { kind: "table", heading: "Edge cases for the accounts", columns: ["Event", "Why it needs its own treatment"], rows: [
        ["Partial refund", "The sale stands but its value has changed"],
        ["Refund in a later month", "The return and the sale fall in different periods"],
        ["Late payment notice", "Money may have moved before the booking record caught up"],
        ["Cancellation without refund", "The service did not happen, yet the money may be retained under policy"],
      ] },
      { kind: "prose", heading: "Agree the vocabulary first", paragraphs: [
        "Finance and consultants often use revenue to mean different things. Decide whether it means what customers paid, what arrived after deductions or what a consultant is due, and label internal reports accordingly.",
      ] },
    ],
    faqs: [
      ["Will invoices be available for download?", "Downloadable invoices and receipts are planned for consultation payments. [Placeholder: documents for platform charges]."],
      ["Are exchange rates applied to my sales?", "Prices are not converted automatically unless a consultant enables conversion. How a gateway settles funds depends on its own terms."],
      ["Is BookACall's charge taken from each consultation automatically?", "That depends on the charging model and settlement arrangement, neither of which is final."],
      ["Does this page give tax advice?", "No. Consult a qualified adviser about your own obligations."],
    ],
    related: ["/pricing/billing-management", "/pricing/platform-commission-plans", "/payments/revenue-settlement"],
  },
  "/pricing/subscription-features": {
    title: "Subscription Features", heading: "What a subscription could gate",
    description: "Which BookACall capabilities could vary by subscription plan, and which protections are meant to apply to every booking.",
    lead: "Plans usually differ in how much you can do and which extras you get. Here is what could reasonably vary, and what should not.",
    sections: [
      { kind: "cards", heading: "Possible points of difference", items: [
        ["Capacity", "Consultants and bookings, since unlimited consultants are described as subject to subscription limits."],
        ["Team tools", "Company management for several members."],
        ["Profile extras", "Premium presentation features."],
        ["Developer access", "API usage under its own plan."],
        ["Domain", "A custom domain, once that exists."],
      ] },
      { kind: "list", heading: "Rules that apply to bookings regardless of plan", intro: "These are business rules of the product, not upgrades:", items: [
        "No confirmation without verified payment",
        "No overlapping confirmed bookings for one consultant",
        "No access to another company's private data",
        "Original price retained on each booking",
        "Idempotent handling of payment events",
      ] },
      { kind: "prose", heading: "How allocation will be controlled", paragraphs: [
        "Platform administrators are meant to configure pricing plans independently, and prices and commission percentages are not to be written into the code. This allows tiers to be adjusted without rebuilding the product, which also means you should read the plan description current when you subscribe.",
        "[Placeholder: final feature-to-plan allocation].",
      ] },
      { kind: "table", heading: "Reading a future plan sheet", columns: ["If it says", "Check"], rows: [
        ["Unlimited", "Whether any fair-use condition is attached"],
        ["Included", "Whether third-party costs are separate"],
        ["Coming soon", "Treat as unavailable"],
      ] },
      { kind: "prose", heading: "If a feature moves between plans", paragraphs: ["Because plans can be configured, allocation may change over time. Reasonable questions for any future terms are how much notice you would get, whether an existing subscriber keeps what they had until renewal, and what happens to data created with a feature you no longer have. None of these is answered yet: [Placeholder: plan change policy]."] },
      { kind: "steps", heading: "Sort your needs before reading plans", items: [
        ["Mark essentials", "Features without which you could not take a single booking."],
        ["Mark time savers", "Things you could do by hand for a while."],
        ["Mark wishes", "Nice additions that would not change your decision."],
        ["Match essentials first", "Reject any tier that misses one, whatever else it offers."],
        ["Revisit later", "Move items between lists after you have used the product."],
      ] },
      { kind: "prose", heading: "A hypothetical sorting", paragraphs: [
        "A two person advisory practice might call calendar conflict checks and payment before confirmation essential, treat report exports as a time saver and list a custom domain as a wish. That last item should not drive the choice, since it does not exist yet. Their shortlist then depends on how each tier handles two consultants.",
      ] },
      { kind: "list", heading: "Questions about any single gated feature", intro: "Put these to the plan description for each essential:", items: [
        "Is it available to every member or only some roles?",
        "Does it carry a usage ceiling of its own?",
        "Does it rely on an outside account you must pay for?",
        "Is it built today, planned, or on the roadmap?",
      ] },
      { kind: "prose", heading: "Features that rely on other services", paragraphs: [
        "A plan can only open up what the platform controls. Calendar sync still needs your Google or Outlook account, and payment methods still depend on the gateway and merchant country, whichever tier you hold.",
      ] },
    ],
    faqs: [
      ["Could a plan limit which meeting tools I use?", "[Placeholder: integration availability per plan]. The design itself lets each consultant choose Google Meet, Zoom or a manual link."],
      ["Are reminders a paid extra?", "[Placeholder: packaging of notification channels]. Email reminders are part of the planned product; WhatsApp and SMS are optional."],
      ["Is multi-factor authentication a paid feature?", "The security requirements call for MFA for administrators. [Placeholder: whether optional MFA for others varies by plan]."],
      ["Can features be bought one at a time?", "[Placeholder: add-on purchasing]."],
    ],
    related: ["/pricing/plan-comparison", "/pricing/premium-consultant-features", "/pricing/booking-limits"],
  },
  "/pricing/pricing-comparison": {
    title: "Pricing Comparison", heading: "Comparing ways of being charged",
    description: "Compare subscription, commission and fixed booking fee models using your own figures, without any invented BookACall rates.",
    lead: "Which charging model is cheaper depends on your price and volume. This page gives you the method; the rates are still to come.",
    sections: [
      { kind: "table", heading: "How each model behaves", columns: ["Model", "Cost in a quiet month", "Cost as price rises", "Cost as bookings rise"], rows: [
        ["Subscription", "Stays", "Unchanged", "Unchanged within limits"],
        ["Percentage commission", "Falls away", "Rises", "Rises"],
        ["Fixed booking fee", "Falls away", "Unchanged", "Rises"],
      ] },
      { kind: "steps", heading: "Do the sum yourself", items: [
        ["Write your average price", "Use one currency at a time."],
        ["Estimate monthly paid bookings", "Run a low case and a hopeful case."],
        ["Apply each model", "Insert [Placeholder: subscription amount], [Placeholder: commission rate] or [Placeholder: booking fee] when published."],
        ["Add outside costs", "Include gateway charges, tax and meeting tool subscriptions."],
      ] },
      { kind: "prose", heading: "A shape to remember", paragraphs: [
        "Many short, low-priced calls feel a fixed fee strongly, because it is a large slice of each sale. A few high-priced sessions feel a percentage more. A subscription favours steady volume and penalises long gaps. These are properties of the arithmetic, not forecasts about your business.",
        "Models could also be combined, for example a plan fee plus a commission. [Placeholder: whether any combination will be used].",
      ] },
      { kind: "cards", heading: "Compare like with like", items: [
        ["Refunds", "Ask whether charges are reversed."],
        ["Currencies", "Check which currency fees are calculated in."],
      ] },
      { kind: "prose", heading: "Run a bad month too", paragraphs: ["People tend to compare models using the month they hope for. Repeat the sum with one or two bookings, including one that is refunded. If a model still looks acceptable then, it is a safer choice for you than one that only works when your calendar is full. Revisit the figures when your price or volume changes noticeably."] },
      { kind: "table", heading: "A worked comparison in symbols", intro: "Hypothetical: n paid bookings in a month at price p, subscription S, rate r and fee f.", columns: ["Model", "Monthly platform cost", "Worth checking"], rows: [
        ["Subscription", "S", "Any booking cap attached"],
        ["Commission", "n × p × r", "What base the rate applies to"],
        ["Fixed fee", "n × f", "Whether the customer or consultant bears it"],
        ["Plan plus commission", "S + n × p × r", "Whether the plan lowers the rate"],
      ] },
      { kind: "prose", heading: "Finding the crossover", paragraphs: [
        "A subscription and a commission cost the same when S equals n times p times r. Below that number of bookings, commission is the smaller charge; above it, the subscription is. Divide S by p times r to find the point, once real values for S and r are published. If your expected volume sits close to it, the difference is small and flexibility may matter more than the saving.",
      ] },
      { kind: "list", heading: "Mistakes that skew a comparison", intro: "Watch for these when filling in your figures:", items: [
        "Mixing currencies in one average price",
        "Counting enquiries as paid bookings",
        "Leaving gateway charges out of one model only",
        "Assuming refunded sales cost nothing",
      ] },
      { kind: "prose", heading: "Record your assumptions", paragraphs: [
        "Write the price, volume and date next to each result, so you can rerun the sum when any of them changes.",
      ] },
    ],
    faqs: [
      ["Should the booking fee be paid by my customer?", "Booking fee is one of the planned pricing settings. Whatever you decide, show the total before payment."],
      ["Do the models change what my customer is promised?", "No. Verification, refunds under policy and retention of the original price do not depend on how the platform charges you."],
      ["How does BookACall compare in price with other tools?", "We do not publish comparisons with other companies, and our own prices are not set."],
      ["Can I choose my charging model?", "[Placeholder: whether users may select between models]."],
    ],
    related: ["/pricing/platform-commission-plans", "/payments/consultation-booking-fees", "/pricing/plan-comparison"],
  },
  "/pricing/plan-comparison": {
    title: "Plan Comparison", heading: "Free, Professional, Business, Enterprise",
    description: "A side-by-side view of the four proposed BookACall tiers, showing what is stated and which details are still placeholders.",
    lead: "Here are the four proposed tiers next to each other. Cells left as placeholders have not been decided, so do not read them as yes or no.",
    sections: [
      { kind: "table", heading: "Side by side", columns: ["", "Free", "Professional", "Business", "Enterprise"], rows: [
        ["Stated focus", "Limited use", "Individuals", "Companies and teams", "Custom needs"],
        ["Price", "[Placeholder]", "[Placeholder]", "[Placeholder]", "[Placeholder]"],
        ["Consultants", "Limited", "Individual", "Team", "[Placeholder]"],
        ["Bookings", "Limited", "[Placeholder]", "[Placeholder]", "[Placeholder]"],
        ["Advanced features", "[Placeholder]", "Intended", "[Placeholder]", "[Placeholder]"],
        ["Team management", "[Placeholder]", "[Placeholder]", "Intended", "[Placeholder]"],
        ["Custom integrations", "[Placeholder]", "[Placeholder]", "[Placeholder]", "Intended"],
      ] },
      { kind: "steps", heading: "Finding your column", items: [
        ["Are you buying for others?", "If so, start at Business."],
        ["Do you need bespoke connections?", "That points towards Enterprise."],
        ["Are you one person with regular bookings?", "Look at Professional."],
        ["Still testing the idea?", "Free may be enough, depending on its limits."],
      ] },
      { kind: "prose", heading: "Treat this as provisional", paragraphs: [
        "The specification calls these potential SaaS tiers. Names, number of tiers and contents may change before anything is sold, and administrators are to be able to configure plans.",
        "Features marked as roadmap elsewhere on this site, such as group sessions and packages, should not be assumed in any column.",
      ] },
      { kind: "cards", heading: "Questions that separate the columns", items: [["How many people?", "Individual use and team use are the clearest dividing line in the proposal."], ["How many bookings?", "Free is described as limited, so your volume matters."], ["Who administers?", "Company oversight, roles and reports point to the higher tiers."], ["What must connect?", "Bespoke system links belong in an Enterprise discussion."]] },
      { kind: "prose", heading: "When two columns both fit", paragraphs: ["A small partnership could look like two individuals or one team. Decide by whether anyone needs to see or manage the other person's bookings and payments."] },
      { kind: "table", heading: "Hypothetical readers and where they might start", columns: ["Reader", "Column to study first", "Open point to resolve"], rows: [
        ["Mentor testing paid calls", "Free", "How small the booking limit is"],
        ["Independent consultant with steady demand", "Professional", "Which advanced features are meant"],
        ["Firm with a leadership team", "Business", "How members are counted"],
        ["Group needing its own systems connected", "Enterprise", "What custom work includes"],
      ] },
      { kind: "list", heading: "Protections that do not depend on a column", intro: "Whichever tier you compare, the design expects these of every booking:", items: [
        "Money verified by the backend before confirmation",
        "Overlapping confirmed sessions refused",
        "One company's records closed to another",
        "Pricing at the time of booking preserved",
      ] },
      { kind: "prose", heading: "Filling the blanks when figures arrive", paragraphs: [
        "Copy the comparison table and replace each placeholder only with wording from published terms. Where a cell still cannot be filled, write the question beside it. Then strike out any tier that fails a firm requirement, and compare cost only among the survivors.",
        "A hypothetical firm needing team oversight would drop an individual tier at once, even if its price looked attractive.",
      ] },
      { kind: "list", heading: "Rows the table does not yet have", intro: "Add these to your own copy and ask about each:", items: [
        "Support channel and response expectations",
        "Billing period and currency of the plan",
        "Any commission or booking fee charged alongside",
        "Notice required to cancel",
        "Access to reports and exports after leaving",
      ] },
    ],
    faqs: [
      ["Can I compare tiers on features that are roadmap items?", "Leave them out of the comparison, because no tier can deliver something that has not been built."],
      ["Will existing subscribers be moved if tiers change?", "[Placeholder: treatment of subscribers when plans are revised]."],
      ["Where does an independent consultant fit?", "Professional is aimed at individuals, though a Free tier may be enough while demand is still being tested."],
      ["Which plan is recommended?", "No recommendation is sensible until prices and limits are published."],
      ["Do higher tiers include everything below them?", "[Placeholder: inheritance of features between tiers]."],
    ],
    related: ["/pricing", "/pricing/subscription-features", "/pricing/upgrade-plan"],
  },
  "/pricing/upgrade-plan": {
    title: "Upgrade Plan", heading: "Moving to a larger plan",
    description: "When you might upgrade a BookACall plan, what to prepare, and which proration and timing rules are still undecided.",
    lead: "Upgrading is not available yet. When it is, a little preparation will help you move at the right time.",
    sections: [
      { kind: "cards", heading: "Signs you have outgrown a plan", items: [
        ["Booking ceiling", "Demand is approaching the allowed number."],
        ["A second consultant", "Someone else needs their own page and calendar."],
        ["Company controls", "You need roles, reports or branding."],
        ["System connections", "Manual copying between tools takes too long."],
      ] },
      { kind: "steps", heading: "Before you switch", items: [
        ["Identify the single reason", "Confirm the larger plan actually addresses it."],
        ["Check the billing person", "Make sure the right company or individual will be charged."],
        ["Review member roles", "Decide who becomes an administrator."],
        ["Read the timing terms", "Look at when the new charge and limits begin."],
      ] },
      { kind: "table", heading: "Rules still to be set", columns: ["Topic", "Position"], rows: [
        ["Immediate or next cycle", "[Placeholder: effective time]"],
        ["Part-period charges", "[Placeholder: proration]"],
        ["Going back down", "[Placeholder: downgrade rules]"],
        ["Excess members after downgrade", "[Placeholder: handling]"],
      ] },
      { kind: "prose", heading: "What should carry over", paragraphs: [
        "A plan change is a commercial event, so we would expect your profile address, services and booking history to remain. That expectation is not yet a written requirement; [Placeholder: confirm continuity on plan change].",
      ] },
      { kind: "prose", heading: "A hypothetical timing example", paragraphs: ["An independent consultant plans to bring in a colleague next month. Upgrading on the day of the invitation would leave no time to check roles, branding and payment settings. Reading the terms a few weeks ahead, then switching shortly before the colleague's onboarding, gives room to correct mistakes. The right timing will also depend on how charges for a partial period are calculated, which is still open."] },
      { kind: "list", heading: "Checks on the day after switching", intro: "Confirm the change did what you expected:", items: [
        "The active plan shown matches what you chose",
        "New members can be invited and reach profile setup",
        "Existing booking links still open the right pages",
        "Upcoming consultations appear unchanged",
        "Roles give administrators access and nobody extra",
      ] },
      { kind: "prose", heading: "When upgrading is the wrong fix", paragraphs: [
        "Not every shortage is a plan problem. If openings run out because your own daily maximum is low, change your availability settings. If a visitor cannot see times, check calendar conflicts, notice period and profile visibility. A larger tier would only help where the plan itself sets the boundary.",
        "Equally, a feature listed on the roadmap cannot be obtained by upgrading, because it has not been built.",
      ] },
      { kind: "table", heading: "Common moves and what to prepare", columns: ["Move", "Prepare"], rows: [
        ["Free to Professional", "A record of bookings against the limit you met"],
        ["Professional to Business", "A list of colleagues, their roles and who administers"],
        ["Business to Enterprise", "A written description of each custom connection needed"],
      ] },
      { kind: "prose", heading: "Joining a company is a different step", paragraphs: [
        "An individual who is invited into a company is designed to keep one account with a new membership. Whether their personal subscription then ends, continues or is credited has not been decided, so ask before assuming you will not pay twice.",
      ] },
      { kind: "prose", heading: "Keep a note of why", paragraphs: [
        "Record the reason for upgrading and revisit it after a few months. If the need has passed, that note makes a later downgrade an easy decision.",
      ] },
    ],
    faqs: [
      ["Can I upgrade for a single busy month?", "[Placeholder: minimum term on a plan]."],
      ["Who should approve an upgrade in a company?", "Decide internally who may commit spend. [Placeholder: roles permitted to change plans in the product]."],
      ["Will upgrading change the prices my customers pay?", "No plan change should rewrite your consultation prices, and past bookings keep their original pricing."],
      ["Is there downtime during an upgrade?", "[Placeholder: behaviour during plan changes]."],
    ],
    related: ["/pricing/plan-comparison", "/pricing/subscription-management", "/pricing/booking-limits"],
  },
  "/pricing/billing-management": {
    title: "Billing Management", heading: "Keeping billing details in order",
    description: "A guide for whoever handles BookACall bills: details to prepare, records to keep, card safety and open billing questions.",
    lead: "This is for the finance contact or account owner who will look after platform bills once charging begins.",
    sections: [
      { kind: "list", heading: "Details worth gathering", intro: "Likely inputs for any business billing setup:", items: [
        "Legal name and address of the paying entity",
        "Tax registration identifiers, if you have them",
        "The inbox that should receive bills",
        "Who approves spending and who is the backup",
        "Preferred currency, subject to what is offered",
      ] },
      { kind: "prose", heading: "Card safety", paragraphs: [
        "The platform is never to store card numbers or CVV codes. Payments are to use a gateway's hosted checkout or approved tokenisation. If anyone asks you to send card details by email or chat, do not.",
        "The same caution applies to unexpected bills. A hypothetical email asking you to pay a BookACall invoice by transfer should be verified through a channel you already trust, especially while no billing process has been published.",
      ] },
      { kind: "table", heading: "Documents and where they come from", columns: ["Document", "Concerns", "Status"], rows: [
        ["Platform invoice", "Your use of BookACall", "[Placeholder: format and delivery]"],
        ["Consultation invoice or receipt", "A customer's booking", "Planned in the product"],
        ["Gateway statement", "Processing and settlement", "Issued under the provider's terms"],
      ] },
      { kind: "steps", heading: "A monthly habit", items: [
        ["Match", "Compare platform bills with the plan you believe you are on."],
        ["Reconcile", "Check consultation receipts against gateway records."],
        ["Remove access", "Update billing contacts when staff change."],
      ] },
      { kind: "prose", heading: "Keeping platform and sales records apart", paragraphs: ["File what you pay for the software separately from what customers pay you. The two have different counterparties, may carry different tax treatment and are reviewed for different reasons. If your company collects consultation revenue centrally on behalf of staff, agree internally how each person's share is reported before the first sale, and ask your accountant how it should be recorded."] },
      { kind: "list", heading: "When a bill looks wrong", intro: "Collect the facts before raising it:", items: [
        "The invoice reference and the period it covers",
        "The plan you expected to be on",
        "Members who joined or left during that period",
        "The amount you calculated and how",
        "Any written terms you are relying on",
      ] },
      { kind: "prose", heading: "Year-end preparation", paragraphs: [
        "Decide early where exports and receipts will be stored and for how long, following your own record-keeping duties. Do not leave the only copy inside any single service. A short monthly export is far less work than reconstructing a year of transactions at once.",
      ] },
      { kind: "table", heading: "Who should see what", intro: "A hypothetical access plan to adapt to your organisation:", columns: ["Person", "Needs"], rows: [
        ["Account owner", "Plan details and renewal information"],
        ["Finance contact", "Bills, receipts and exports"],
        ["Company administrator", "Company payment reports"],
        ["Individual consultant", "Their own earnings and payment history"],
      ] },
      { kind: "prose", heading: "Changing the billing contact", paragraphs: [
        "When the finance contact moves on, update the recipient address before their mailbox closes, hand over stored exports and note any open query. A hypothetical firm that skips this may only discover missed bills when something stops working.",
      ] },
      { kind: "prose", heading: "Failed subscription payments", paragraphs: [
        "Nothing has been decided about what happens if a platform payment fails, so ask about grace periods and the effect on booking pages before relying on automatic renewal.",
      ] },
    ],
    faqs: [
      ["Can bills go to a shared finance inbox?", "[Placeholder: configurable billing recipients]. A shared address is usually safer than one person's mailbox."],
      ["Can I download past platform bills?", "[Placeholder: billing history access]. Downloadable invoices and receipts are described for consultation payments."],
      ["How do I dispute a charge?", "[Placeholder: billing support contact and process]."],
      ["Is a billing contact the same as a company admin?", "[Placeholder: whether a separate billing role exists]."],
    ],
    related: ["/pricing/saas-billing", "/pricing/subscription-management", "/payments/invoice-generation"],
  },
  "/pricing/enterprise-pricing": {
    title: "Enterprise Pricing", heading: "How an enterprise quote might be shaped",
    description: "Factors likely to shape a BookACall enterprise price and the questions to ask of any quote. No figures are published.",
    lead: "Enterprise charges are expected to be a subscription of their own. No figure, minimum or discount has been set.",
    sections: [
      { kind: "table", heading: "Factors a quote could depend on", intro: "Reasonable inputs for discussion, not a published formula:", columns: ["Factor", "Why it could matter"], rows: [
        ["Number of companies", "Each is a separate tenant to configure"],
        ["Number of consultants", "Subscription limits apply to them"],
        ["API volume", "Usage plans are a separate model"],
        ["Custom integration work", "Effort differs widely"],
        ["Support expectations", "Response commitments have a cost"],
      ] },
      { kind: "list", heading: "Ask of any quote", intro: "Insist on a written answer to each:", items: [
        "What is delivered today and what is only planned?",
        "Is there a per-booking commission on top?",
        "How are added members charged mid-term?",
        "Which third-party costs are excluded?",
        "What are the renewal and exit terms?",
        "How would you retrieve your data?",
      ] },
      { kind: "prose", heading: "Roadmap and money", paragraphs: [
        "Some items on the enterprise list, including SSO and centralised billing, are future features. Paying for a tier should not be taken as paying for those unless a written agreement says so with its own terms.",
        "[Placeholder: enterprise pricing and procurement contact].",
      ] },
      { kind: "prose", heading: "Preparing a realistic scope", paragraphs: ["A quote is only as good as the description behind it. Give a headcount you expect in the first quarter of use and a separate figure for later growth. Separate must-have integrations from nice-to-have ones. State whether a pilot in one company comes first. Vendors, including us, can then price the work you actually need rather than a larger imagined rollout."] },
      { kind: "table", heading: "Comparing two hypothetical quotes", intro: "A headline figure alone hides differences such as these:", columns: ["Line", "Quote that looks cheaper", "Quote that looks dearer"], rows: [
        ["Integration work", "Billed separately", "Included for named systems"],
        ["Added members", "Charged at once", "Reviewed at renewal"],
        ["Commission", "Applied to each sale", "None"],
        ["Support", "Not described", "Response commitment written down"],
      ] },
      { kind: "prose", heading: "Cost the whole first year", paragraphs: [
        "Add to any quote your own effort: setting up companies and roles, arranging merchant accounts, testing integrations and training administrators. Gateway charges and meeting tool subscriptions sit outside the platform price too. Compare quotes on that total, using your expected volumes, and ask what would change it.",
      ] },
      { kind: "list", heading: "Information that makes a quote comparable", intro: "Send every bidder the same description:", items: [
        "Companies and consultants at launch and a year on",
        "Countries, currencies and collection arrangement",
        "Systems to connect and the events each needs",
        "Requirements that are mandatory rather than preferred",
        "Expected monthly bookings, stated as a range",
      ] },
      { kind: "prose", heading: "A hypothetical clause to request", paragraphs: [
        "Suppose a group depends on a custom reporting feed. It can ask that the quote name the feed, say how acceptance will be tested, state what happens if it is late and show who pays when the group's own system changes.",
      ] },
      { kind: "list", heading: "Warning signs in a proposal", intro: "Send it back for clarification if you see these:", items: [
        "A roadmap feature listed with no delivery condition",
        "Unlimited use with no definition",
        "Integration effort described only as included",
        "Renewal terms left to a later document",
      ] },
      { kind: "prose", heading: "Keeping the quote current", paragraphs: [
        "If your headcount or integration list changes during discussions, ask for a revised written quote instead of relying on spoken adjustments.",
      ] },
    ],
    faqs: [
      ["Is there a charge for a pilot?", "[Placeholder: pilot pricing and conditions]."],
      ["Is there a minimum team size?", "[Placeholder: eligibility rules]."],
      ["Will a quote be fixed for a set period?", "[Placeholder: quote validity]."],
      ["Can several of our companies share one bill?", "Centralised billing is a roadmap item, so do not plan on it yet."],
    ],
    related: ["/pricing/enterprise-plan", "/pricing/api-usage-plans", "/business/multi-company-management"],
  },
  "/pricing/platform-commission-plans": {
    title: "Platform Commission Plans", heading: "Commission on consultation bookings",
    description: "How per-booking platform commission is meant to be configured, recorded and treated on refunds. No rate has been set.",
    lead: "One possible model is a commission taken per booking. The platform administrator is to configure it, and no percentage is fixed.",
    sections: [
      { kind: "prose", heading: "Configurable by design", paragraphs: [
        "Commission percentages must not be hard-coded. That leaves room for different arrangements, but which arrangements will exist, and for whom, is a business decision not yet taken. [Placeholder: commission rate and eligibility].",
      ] },
      { kind: "steps", heading: "An illustration without numbers", intro: "A hypothetical sale, using symbols in place of amounts:", items: [
        ["Customer pays P", "P is the consultation price shown at checkout."],
        ["Gateway keeps G", "G is the provider's charge."],
        ["Platform commission C", "C follows the configured rule."],
        ["Remainder", "The rest, after any tax treatment, belongs to the party set by the settlement model."],
      ] },
      { kind: "table", heading: "Questions a commission policy must answer", columns: ["Case", "To be defined"], rows: [
        ["Full refund", "[Placeholder: is commission returned?]"],
        ["Partial refund", "[Placeholder: is it reduced in proportion?]"],
        ["Discounted booking", "[Placeholder: calculated before or after discount]"],
        ["Tax on the price", "[Placeholder: included in the base or not]"],
        ["No-show", "[Placeholder: treatment]"],
      ] },
      { kind: "cards", heading: "Fairness to existing bookings", items: [
        ["Rate changes", "[Placeholder: whether a new rate applies only to later sales]"],
        ["Records", "Net amounts and fees are to be stored with each payment."],
      ] },
      { kind: "prose", heading: "Showing it to consultants", paragraphs: ["Whatever rate is eventually set, a consultant should be able to see for each sale what the customer paid, what was deducted and what remains. Company administrators comparing options should ask to see an example statement, and should check whether commission applies to money collected in the company's own merchant account."] },
      { kind: "list", heading: "Set your price with commission in mind", intro: "Hypothetical questions for a consultant before publishing a fee:", items: [
        "What is the least you would accept for this session after deductions?",
        "Does a promotional price still clear that figure?",
        "Would a short, low-priced service be worth offering once costs come out?",
        "Have you allowed for tax separately from commission?",
      ] },
      { kind: "prose", heading: "How the records would support a check", paragraphs: [
        "Each booking is to retain the price it was made at, and each payment is to store gateway fee, tax and net amount alongside the currency. The architecture also keeps the ledger ready for commissions and platform fees. Together these should let someone trace one sale from the customer's payment to what was left, provided the commission rule in force at the time is recorded too: [Placeholder: how historical rates are kept].",
        "Currencies should be reviewed separately, since a percentage of an AED sale and of an INR sale are not additive without conversion.",
      ] },
      { kind: "prose", heading: "Notice and disagreement", paragraphs: [
        "Ask how a change in commission would be announced and how you could query a deduction you think is wrong. Both are unanswered: [Placeholder: notice period and dispute process].",
        "Keep your own note of the terms you accepted so that a later statement can be checked against them.",
      ] },
      { kind: "prose", heading: "A hypothetical statement query", paragraphs: [
        "A consultant sees that two sales at the same price left different net amounts. Before assuming an error, they would check currency, payment method, discount and the date of each sale.",
      ] },
    ],
    faqs: [
      ["Could companies get different rates?", "[Placeholder: per-company commission arrangements]. Percentages must be configurable, which does not mean any particular arrangement is offered."],
      ["Is commission the same as a booking fee?", "They are listed as separate models: one is taken per booking as commission, the other is a fixed fee."],
      ["Does commission mean the platform pays me out?", "Not necessarily. Automatic payouts to individual consultants are not assumed without provider approval and regulatory onboarding."],
      ["Is commission charged on every plan?", "[Placeholder: relationship between plans and commission]."],
    ],
    related: ["/payments/platform-commission-management", "/pricing/pricing-comparison", "/pricing/saas-billing"],
  },
  "/pricing/premium-consultant-features": {
    title: "Premium Consultant Features", heading: "Paid extras for consultant profiles",
    description: "Premium profile features are a possible BookACall charge. Nothing is chosen yet, and no extra promises more bookings.",
    lead: "Premium profile features are named as a possible source of platform revenue. The specification does not say what they are.",
    sections: [
      { kind: "table", heading: "Stated versus undecided", columns: ["Point", "Position"], rows: [
        ["That premium profile features may be charged for", "Stated"],
        ["Which features count as premium", "[Placeholder: list]"],
        ["Price", "[Placeholder: amount]"],
        ["Whether included in higher plans", "[Placeholder: inclusion]"],
      ] },
      { kind: "cards", heading: "Improve your profile without waiting", intro: "These profile fields are part of the core description:", items: [
        ["Clear photograph and title", "Visitors should know who they are booking."],
        ["Specific expertise", "Name the problems you help with."],
        ["Languages and timezone", "Practical facts that prevent a poor match."],
        ["Honest experience", "Years of experience are optional and self-declared."],
        ["Visible policy", "Show your cancellation terms."],
      ] },
      { kind: "prose", heading: "What no upgrade should be read as", paragraphs: [
        "A paid profile feature is not an endorsement or a verification of your qualifications, and it offers no assurance of more visitors, bookings or earnings. You remain responsible for the accuracy of your claims and for any professional rules that apply to you.",
        "AI-based consultant discovery and recommendations are roadmap ideas and are not described as premium or paid placement.",
      ] },
      { kind: "list", heading: "Before buying any extra", intro: "Ask yourself:", items: [
        "Which visitor problem would it solve?",
        "Can you tell afterwards whether it helped?",
        "Can you cancel it separately from your plan?",
      ] },
      { kind: "prose", heading: "Free ways to test demand", paragraphs: ["Before paying for presentation, check the basics. Share your link where people already ask you for advice, offer one clearly described service and read the questions customers type when booking. If visitors reach your page but do not book, the cause may be the offer, the price or the available times, and an added profile feature would not necessarily change any of them."] },
      { kind: "table", heading: "Diagnose the problem before buying", columns: ["What you observe", "Try first"], rows: [
        ["Few people reach your page", "Place the link where your audience already asks questions"],
        ["Visitors leave before choosing a service", "Shorten and sharpen the descriptions"],
        ["They choose a service but find no time", "Review hours, notice and limits"],
        ["They stop at payment", "Check price, currency and available methods"],
      ] },
      { kind: "prose", heading: "A hypothetical profile rewrite", paragraphs: [
        "A consultant's introduction reads as a long career history. They replace the opening with the three kinds of question they answer well, move the history below, state their languages and make the cancellation terms easy to find. None of that costs anything, and it gives visitors the information needed to decide. Whether it changes bookings is something only their own records could show.",
      ] },
      { kind: "list", heading: "Questions for the terms of any paid extra", intro: "Read these answers before paying:", items: [
        "Is it charged once or every period?",
        "Does it stay if you change plan?",
        "What does your profile look like after it ends?",
        "Does company approval apply to what you add?",
      ] },
      { kind: "prose", heading: "Keep claims accurate on any profile", paragraphs: [
        "Extra space or styling invites bigger statements. State only experience and credentials you can support, and avoid wording that suggests a guaranteed result.",
      ] },
    ],
    faqs: [
      ["Can a company buy extras for all its members?", "[Placeholder: company-wide purchase of premium features]."],
      ["Are company colours and logo premium?", "Company branding is listed among company administrator permissions. [Placeholder: whether it depends on a tier]."],
      ["Will premium profiles rank higher when people browse?", "No ranking rule has been specified. [Placeholder: ordering of consultant listings]."],
      ["Do I need premium features to be public?", "Public, unlisted and hidden are the standard visibility options and are not described as paid."],
    ],
    related: ["/pricing/professional-plan", "/features/consultant-profile-customization", "/pricing/custom-domain-plans"],
  },
  "/pricing/api-usage-plans": {
    title: "API Usage Plans", heading: "Charging for API use",
    description: "API usage plans are a possible BookACall charging model. Learn how to estimate your call volume before limits are set.",
    lead: "Companies that connect their own software may fall under an API usage plan. No quota or price exists yet, and no API is live.",
    sections: [
      { kind: "table", heading: "Terms to look for", columns: ["Term", "Value"], rows: [
        ["Included requests", "[Placeholder: quota and period]"],
        ["Rate limit", "[Placeholder: requests per interval]"],
        ["Overage", "[Placeholder: blocked or charged]"],
        ["Webhook deliveries", "[Placeholder: whether counted]"],
        ["Test traffic", "[Placeholder: whether counted]"],
      ] },
      { kind: "steps", heading: "Estimate your demand", items: [
        ["List each integration action", "For instance syncing consultants or reading availability."],
        ["Note frequency", "Page views that fetch availability add up fastest."],
        ["Add retries", "Failures create extra traffic."],
        ["Allow for peaks", "A campaign can concentrate requests into an afternoon."],
      ] },
      { kind: "list", heading: "Ways to need fewer calls", intro: "Sound design under any plan:", items: [
        "React to webhooks instead of polling for status.",
        "Cache data that rarely changes, such as service descriptions.",
        "Request availability only when a visitor asks to see times.",
        "Back off after errors rather than repeating immediately.",
      ] },
      { kind: "prose", heading: "Rate limits are also protection", paragraphs: [
        "Rate limiting is required on integration endpoints for security, separately from any commercial allowance. A generous plan would still not permit unrestricted bursts. Enterprise API usage management is listed as a future feature.",
      ] },
      { kind: "prose", heading: "Who should own the allowance", paragraphs: ["Usage is easy to lose track of when several tools share one account. Give each integration its own credential if that is supported, name a person responsible for it and review traffic after every release of your own software. A loop that retries without pause can consume an allowance quickly and is better caught in testing than on a bill. [Placeholder: usage reporting]."] },
      { kind: "table", heading: "A hypothetical estimate to adapt", intro: "A company site showing consultants' open times might produce traffic like this:", columns: ["Action", "Driver of volume"], rows: [
        ["List consultants and services", "Page visits, reduced by caching"],
        ["Read availability", "Visitors who open the date picker"],
        ["Create a booking", "Completed customer details"],
        ["Check payment or booking status", "Replaced largely by webhooks"],
        ["Receive events", "Bookings confirmed, changed or cancelled"],
      ] },
      { kind: "prose", heading: "Handling a refused request", paragraphs: [
        "Plan for the moment a limit is reached. Show visitors a plain message with a direct link to the consultant's booking page, log the refusal and retry later with increasing gaps. Never treat a failed or unanswered call as a confirmed booking; check its status before telling a customer anything or creating it again.",
      ] },
      { kind: "list", heading: "Test before you commit to a tier", intro: "Once a test environment exists, measure rather than guess:", items: [
        "Count requests made by one complete booking journey",
        "Replay a webhook to confirm it is processed once",
        "Simulate a busy hour with several visitors browsing times",
        "Check that signature verification rejects altered events",
      ] },
      { kind: "prose", heading: "A hypothetical surprise", paragraphs: [
        "A developer's dashboard refreshes booking status every few seconds in each open tab. Nothing looks wrong in testing with one user, but traffic multiplies when a whole team leaves the page open. Moving to events with an occasional check removes most of it.",
      ] },
      { kind: "prose", heading: "Budgeting before quotas exist", paragraphs: [
        "Give your finance team a low and a high request estimate with the assumptions behind each, and mark the cost as unknown rather than zero.",
      ] },
    ],
    faqs: [
      ["Is API documentation available?", "Not yet. API and webhook documentation are listed among the development deliverables."],
      ["Can I avoid API plans by using links only?", "A plain booking link needs no programming. [Placeholder: whether API access is required for any other feature]."],
      ["Will the embedded widget count against API usage?", "[Placeholder: metering of widget traffic]."],
      ["Do the .gg ecosystem products need a usage plan?", "[Placeholder: terms for ecosystem integrations]."],
    ],
    related: ["/integrations/api-integration", "/integrations/developer-platform", "/pricing/enterprise-pricing"],
  },
  "/pricing/booking-limits": {
    title: "Booking Limits", heading: "Plan limits and your own limits",
    description: "Two kinds of booking limit in BookACall: caps from a subscription plan and daily or weekly caps you set for yourself.",
    lead: "The phrase booking limit can mean two different things. One protects your time; the other is a boundary of your plan.",
    sections: [
      { kind: "table", heading: "Telling them apart", columns: ["", "Your availability limit", "Plan limit"], rows: [
        ["Set by", "The consultant", "The platform's plan"],
        ["Purpose", "Avoid overwork", "Define what a tier includes"],
        ["Measured", "Per day or per week", "[Placeholder: counting period]"],
        ["Change it by", "Editing availability settings", "Changing plan"],
      ] },
      { kind: "cards", heading: "Your own controls", items: [
        ["Daily maximum", "Stops a single day filling with calls."],
        ["Weekly maximum", "Keeps consultation work within the share of your week you intend."],
        ["Advance window", "Restricts how far ahead people can reserve."],
        ["Buffers", "Leaves breathing space between sessions."],
      ] },
      { kind: "prose", heading: "A worked example", paragraphs: [
        "A hypothetical advisor is open from 10:00 to 18:00 but sets a daily maximum of three. After three consultations are booked, further times that day should stop being offered even though hours remain free on the calendar.",
      ] },
      { kind: "list", heading: "Plan limit questions still open", intro: "To be answered before the Free tier or others launch:", items: [
        "[Placeholder: numbers for each plan]",
        "[Placeholder: whether cancelled or refunded bookings count]",
        "[Placeholder: whether limits are per consultant or per company]",
        "[Placeholder: what visitors see when a limit is reached]",
      ] },
      { kind: "prose", heading: "Choosing your own caps", paragraphs: ["Start from the week you want, not the maximum you could survive. Count preparation and follow-up time for each session, then set the weekly figure and let the daily figure stop clusters. Review both after a month of real bookings. Lowering a cap should be thought of as affecting new bookings; check confirmed ones yourself rather than expecting them to change."] },
      { kind: "table", heading: "Why a time might not be offered", columns: ["Cause", "Whose limit", "Remedy"], rows: [
        ["Daily maximum reached", "Yours", "Raise it or wait for another day"],
        ["Weekly maximum reached", "Yours", "Review the weekly figure"],
        ["Inside the notice period", "Yours", "Shorten notice if you can still prepare"],
        ["Beyond the advance window", "Yours", "Extend the window"],
        ["Tier allowance used up", "The plan's", "[Placeholder: behaviour and options]"],
      ] },
      { kind: "prose", heading: "Limits across several services", paragraphs: [
        "A consultant offering both 15 and 60 minute sessions should think about what a count-based cap means. Three short calls and three long ones are very different days. If the mix varies, set working hours and buffers so that the longest likely combination is still comfortable.",
      ] },
      { kind: "steps", heading: "If you are close to a plan allowance", intro: "A hypothetical routine until the exact behaviour is published:", items: [
        ["Check the count", "See how many bookings the period holds so far."],
        ["Look ahead", "Estimate demand for the rest of the period."],
        ["Choose a response", "Upgrade, narrow your hours or hide the profile for a while."],
        ["Protect commitments", "Make sure sessions already paid for will be delivered."],
      ] },
      { kind: "prose", heading: "Caps are not a quality control alone", paragraphs: [
        "A maximum stops volume, not poorly matched requests. Clear service descriptions and a booking question help with that, so use them together with your limits.",
      ] },
      { kind: "prose", heading: "Telling customers when you are full", paragraphs: [
        "If your own caps often close the calendar, say in your description how far ahead people usually need to look, but only once your records support it.",
      ] },
    ],
    faqs: [
      ["Can different services have separate caps?", "[Placeholder: per-service limits]. Daily and weekly maximums are described for the consultant's availability."],
      ["Does a slot on hold use up my daily maximum?", "[Placeholder: whether held, unpaid slots count towards limits]."],
      ["Does a rescheduled call count twice?", "[Placeholder: counting of rescheduled bookings]."],
      ["Can a plan limit cancel a confirmed consultation?", "[Placeholder: treatment of confirmed bookings at a limit]. No such cancellation is described."],
    ],
    related: ["/pricing/free-plan", "/scheduling/advance-booking-configuration", "/pricing/upgrade-plan"],
  },
  "/pricing/team-subscription-plans": {
    title: "Team Subscription Plans", heading: "Subscribing for a whole team",
    description: "How to budget a BookACall team subscription: who counts as a member, roles, joining and leaving, and open billing rules.",
    lead: "If one organisation pays for many consultants, the questions are mostly about who counts. The billing unit has not been decided.",
    sections: [
      { kind: "table", heading: "People to classify", columns: ["Person", "Open question"], rows: [
        ["Active consultant", "[Placeholder: counted as a seat?]"],
        ["Administrator who takes no calls", "[Placeholder: counted?]"],
        ["Invited but not yet activated", "[Placeholder: counted?]"],
        ["Hidden profile", "[Placeholder: counted?]"],
        ["Member of two companies", "[Placeholder: counted by each?]"],
      ] },
      { kind: "steps", heading: "Rolling out gradually", items: [
        ["Invite a first group", "Send email invitations with roles."],
        ["Wait for activation", "An invitation moves through acceptance, activation and profile creation before consultation is enabled."],
        ["Review profiles", "Use approval if your company turns it on."],
        ["Expand", "Add departments once the early setup works."],
      ] },
      { kind: "prose", heading: "Budget with turnover in mind", paragraphs: [
        "Teams change. Ask how a mid-period joiner is charged, whether a seat freed by a leaver can be reassigned, and when a reduction takes effect. [Placeholder: seat change rules].",
        "Remember connected tools too: each consultant who uses Zoom connects their own account, whose cost is outside any BookACall plan.",
      ] },
      { kind: "cards", heading: "Two budget lines", items: [
        ["Platform subscription", "[Placeholder: team price]"],
        ["Per-sale charges", "[Placeholder: any commission or booking fee for teams]"],
      ] },
      { kind: "prose", heading: "Deciding who pays internally", paragraphs: ["A company may buy one subscription and still want departments to carry their share. Department assignment is part of the invitation design, so keep it accurate from the start; it will make any internal split easier. Whether platform bills can be itemised by department is [Placeholder: billing breakdown]."] },
      { kind: "list", heading: "Keep a member register", intro: "A simple record helps you check any future bill:", items: ["Who currently has consultation permission", "Who left and when their profile was disabled", "Which invitations are still unanswered"] },
      { kind: "prose", heading: "A hypothetical budget meeting", paragraphs: [
        "A company expects six people to take bookings, two administrators who will not, and several more who might join later. Finance cannot yet price this, but it can ask for three cases: only the active consultants counted, administrators counted too, and the expected later joiners added. When rules and rates are published, each case can be filled in without gathering the facts again.",
        "The same sheet should note which currencies the team charges and who collects the revenue, since those affect costs outside the subscription.",
      ] },
      { kind: "table", heading: "Leaver checklist with a billing angle", columns: ["Action", "Reason"], rows: [
        ["Set the profile to hidden", "Stops new public bookings"],
        ["Deal with upcoming sessions", "Customers have already paid"],
        ["Review the membership", "Access to company data should end"],
        ["Confirm the next bill", "Check how the departure was counted"],
      ] },
      { kind: "list", heading: "Terms to request in writing for a team", intro: "Ask for each of these before inviting the wider group:", items: [
        "The definition of a billable member",
        "How and when the count is measured",
        "Treatment of people who join or leave mid period",
        "Whether any allowance is shared across the team",
        "What members can still do if the subscription lapses",
      ] },
      { kind: "prose", heading: "Reviewing the team regularly", paragraphs: [
        "Set a quarterly date to compare your member register with who is actually taking bookings. Dormant invitations and profiles hidden for months are the entries most worth questioning, whatever the counting rule turns out to be. Ask each of those people whether they still intend to offer sessions before removing anything, and note the answer beside their name.",
      ] },
    ],
    faqs: [
      ["Do members pay anything themselves under a company plan?", "[Placeholder: charges to individual members]. Outside accounts such as Zoom have their own terms."],
      ["Can we invite people before buying a subscription?", "[Placeholder: invitations before payment]."],
      ["Can different members be on different tiers?", "[Placeholder: mixed plans within one company]."],
      ["Is there a volume discount?", "[Placeholder: discount policy]."],
    ],
    related: ["/pricing/business-plan", "/business/employee-invitations", "/pricing/enterprise-pricing"],
  },
  "/pricing/custom-domain-plans": {
    title: "Custom Domain Plans", heading: "Booking pages on your own domain",
    description: "Custom domains are a BookACall roadmap item with a possible separate charge. See what to use now and how to prepare.",
    lead: "Some companies want booking pages under their own web address. That is future work, and custom domain charges are listed as a possible model.",
    notice: "Custom domains are a roadmap item. They are not available, and no price or date has been set.",
    sections: [
      { kind: "table", heading: "Planned addresses versus a future custom domain", columns: ["Page", "Planned structure", "Custom domain"], rows: [
        ["Consultant profile", "Platform domain followed by your slug", "Roadmap"],
        ["Company page", "Platform domain, company, company name", "Roadmap"],
        ["Single service", "Platform domain, your slug, service name", "Roadmap"],
      ] },
      { kind: "prose", heading: "In the meantime", paragraphs: [
        "You could link to your booking page from your own site, for instance a button on a page you control. URLs and slugs are intended to be configurable, so choose readable ones. A redirect that you set up on your own domain is something to discuss with your web team; visitors would still land on the platform address.",
      ] },
      { kind: "list", heading: "Preparation that will not be wasted", intro: "Sensible groundwork:", items: [
        "Find out who manages your DNS records.",
        "Decide which subdomain you would want.",
        "Keep published links easy to update.",
        "List signatures and printed material that carry the old address.",
      ] },
      { kind: "cards", heading: "Cost questions for later", items: [
        ["Recurring charge", "[Placeholder: fee and billing period]"],
        ["Plan requirement", "[Placeholder: eligible tiers]"],
        ["Certificates", "[Placeholder: who provides and renews them]"],
      ] },
      { kind: "prose", heading: "Why the address matters", paragraphs: ["A familiar domain can reassure a visitor about whom they are paying. Until it is available, your company logo, colours and description are the planned ways to show that a booking page belongs to you. Tell customers which address to expect, especially in messages asking them to pay, so that they can recognise the genuine page."] },
      { kind: "steps", heading: "A hypothetical future switch", intro: "If custom domains arrive, a careful move might run like this:", items: [
        ["Confirm terms", "Fee, eligible plan and what the feature covers."],
        ["Prepare records", "Your web team sets up the chosen subdomain as instructed."],
        ["Test privately", "Open profile, service and booking management pages."],
        ["Update links", "Signatures, cards, social bios and website buttons."],
        ["Watch old addresses", "[Placeholder: whether previous links keep working]."],
      ] },
      { kind: "list", heading: "Decide whether you need it at all", intro: "A custom domain matters more in some cases than others:", items: [
        "Customers are asked to pay and may not know the platform's name",
        "Your policy requires public pages on company addresses",
        "Several brands in a group need visibly separate pages",
        "A direct link in a social bio may already be enough",
      ] },
      { kind: "prose", heading: "A hypothetical printed card", paragraphs: [
        "A consultancy is ordering business cards and wants a booking address on them. Printing a future custom domain would be a mistake, because nothing confirms it will work or when. A safer choice is an address on a page the firm already controls, with a button that leads to the booking page, so the destination can be changed later without reprinting.",
      ] },
      { kind: "prose", heading: "Emails and other addresses", paragraphs: [
        "A web address for booking pages is a different thing from the sender address on confirmation messages. Whether messages could come from your own domain is not described, so ask separately: [Placeholder: sender address options].",
      ] },
    ],
    faqs: [
      ["Should I delay using the product until domains are supported?", "Only if a company address is a firm requirement. No date exists, so waiting has no known end."],
      ["Could each company in a group have its own domain?", "[Placeholder: domains per company]."],
      ["Will BookACall sell me a domain?", "Nothing of that kind is described."],
      ["Does a custom domain include white labelling?", "Company logo and colours are part of company branding. Removal of platform branding is not specified."],
    ],
    related: ["/pricing/enterprise-plan", "/business/company-branding", "/features/booking-page-customization"],
  },
  "/pricing/frequently-asked-pricing-questions": {
    title: "Frequently Asked Pricing Questions", heading: "Pricing questions, answered honestly",
    description: "Short answers about BookACall pricing: plans, commissions, currencies, refunds, taxes and what has not been decided.",
    lead: "Many answers are currently that something is undecided. We say so directly, and point out what the design already fixes.",
    sections: [
      { kind: "table", heading: "Quick status check", columns: ["Topic", "Decided?"], rows: [
        ["Tier names", "Proposed only"],
        ["Plan prices", "No"],
        ["Commission or booking fee", "No"],
        ["You set your consultation price", "Yes, by design"],
        ["Initial currencies for consultations", "INR, AED and USD, with eligible payment setups"],
        ["Payment gateway", "No"],
      ] },
      { kind: "prose", heading: "About currencies", paragraphs: [
        "You may price a service separately in each supported currency. Amounts are not converted automatically unless a consultant explicitly enables conversion. This concerns what your customers pay; the currency of any BookACall subscription is [Placeholder: billing currency].",
      ] },
      { kind: "cards", heading: "About refunds and tax", items: [
        ["Customer refunds", "Follow the configured cancellation and refund policy, and are tracked apart from the cancellation."],
        ["Subscription refunds", "[Placeholder: policy for platform charges]"],
        ["Tax", "Tax applicability is a pricing setting; what you owe is a matter for your adviser."],
      ] },
      { kind: "list", heading: "Where to read further", intro: "Related topics have their own pages:", items: [
        "Side-by-side view of proposed tiers",
        "Comparison of subscription, commission and fee models",
        "Difference between plan limits and availability limits",
      ] },
      { kind: "prose", heading: "Asking us something not covered", paragraphs: ["If your question affects a decision, such as whether a team can join or how money would reach a company, note it with the details of your country, currencies and number of consultants. [Placeholder: pricing contact channel]. Please do not treat silence on this page as a yes: anything not stated here should be considered undecided until written terms say otherwise."] },
      { kind: "table", heading: "Questions by who is asking", columns: ["Asker", "Typical question", "Current answer"], rows: [
        ["Solo consultant", "Must I pay to publish a profile?", "[Placeholder: requirement]"],
        ["Company administrator", "How are members counted?", "Not decided"],
        ["Finance contact", "Who issues the customer's receipt?", "Depends on the settlement setup"],
        ["Customer", "Is there a charge on top of the price?", "A booking fee is a possible setting; the total should be shown before paying"],
        ["Developer", "Is API access priced?", "API usage plans are a possible model"],
      ] },
      { kind: "prose", heading: "Reading a placeholder correctly", paragraphs: [
        "A marked placeholder means a fact is missing, not that the answer is free, included or unlimited. If your decision hangs on one, list it and revisit when commercial terms are published. A hypothetical team that cannot proceed without knowing the seat rule should record that as the blocking question and avoid announcing booking links internally until it is answered.",
      ] },
      { kind: "list", heading: "What is already fixed about money", intro: "These do not wait for a price list, because they are rules of the design:", items: [
        "Customers pay before a booking is confirmed",
        "A changed price does not alter earlier bookings",
        "Refunds are recorded apart from cancellations",
        "Card numbers and CVV codes are not stored",
        "Platform rates are configurable, not written into code",
      ] },
      { kind: "prose", heading: "Which currency question are you asking?", paragraphs: [
        "Separate three things when you write to anyone about money: the currency your customer pays, the currency your merchant account settles and the currency of a platform bill. Each can have a different answer.",
      ] },
    ],
    faqs: [
      ["Is a payment gateway fee the same as a platform fee?", "No. The gateway charges for processing a payment, while any platform charge is for using BookACall."],
      ["When will prices be announced?", "[Placeholder: announcement timing]. No date has been given."],
      ["Do customers pay anything to browse profiles?", "Browsing is not described as paid. Customers pay when they book a priced consultation."],
      ["Can I offer a discount on my consultations?", "Discount and promotional price are among the planned pricing settings."],
    ],
    related: ["/pricing", "/pricing/plan-comparison", "/pricing/pricing-comparison"],
  },
};

export default pages;
