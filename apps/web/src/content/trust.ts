import type { PageContent } from "./types.ts";

// Source: SRS v1.0. Security text describes design requirements; none of it is audited or operating.
const pages: Record<string, PageContent> = {
  "/trust-and-support/security-overview": {
    title: "Security Overview", heading: "What the security design has to protect",
    description: "The security requirements BookACall is being designed around: bookings, payments, company data and meeting links. Not yet audited.",
    lead: "BookACall is in development. This page is a map of the security requirements in its specification, not a report on controls that are running or have been tested.",
    sections: [
      { kind: "table", heading: "Four things worth protecting", columns: ["Asset", "Main risk", "Designed response"], rows: [
        ["Booking records", "Two people confirmed for one time", "Database-level protection and a second availability check"],
        ["Payments", "A false success message", "Signed provider notifications verified by the backend"],
        ["Company data", "One company reading another's", "Tenant isolation enforced on the server"],
        ["Meeting access", "A host link reaching a customer", "Host start links stored securely and never shown to customers"],
      ] },
      { kind: "list", heading: "Baseline requirements", intro: "The specification asks for each of these to be built in from the start.", items: ["HTTPS for traffic", "Password hashing and session expiry", "Brute-force protection and API rate limiting", "Defences against cross-site scripting, request forgery and SQL injection", "Secure webhook validation and payment signature checks", "Secure handling of file uploads", "Masking of sensitive information", "Audit logging of important administrative actions", "Backup and recovery"] },
      { kind: "cards", heading: "Who carries which part", intro: "Security is shared. The platform design covers only some of it.", items: [
        ["The platform", "Is designed to enforce permissions, verify payment messages, protect stored tokens and keep companies apart."],
        ["Company administrators", "Will decide who is invited, which role each person holds and who may touch payment settings."],
        ["Consultants", "Will look after their own sign-in, connected accounts and what they write in profiles and calendars."],
        ["Customers", "Should keep the secure booking link private and check where they are entering payment details."],
        ["Outside providers", "Payment, calendar, meeting and message services apply their own controls, which this page cannot vouch for."],
      ] },
      { kind: "prose", heading: "How it is meant to be checked", paragraphs: [
        "Planned testing covers authorisation, tenant isolation, authentication, payment handling, API penetration testing and the OWASP Top 10 categories.",
        "A production security audit sits in the final development phase, and a security audit report is a required deliverable. Until that work happens and its scope is published, please treat every statement here as intent.",
      ] },
      { kind: "table", heading: "Questions an evaluator can ask", intro: "Use these to track what is still evidence you have not seen.", columns: ["Question", "What would answer it", "Today"], rows: [
        ["Can one company read another's records?", "Results of the tenant isolation tests", "Not published"],
        ["Can a booking be confirmed without payment?", "Results of the payment edge cases", "Not published"],
        ["Where are secrets kept?", "Deployment and environment documentation", "Not published"],
        ["What happens after data loss?", "Backup and recovery documentation", "Not published"],
        ["Who has reviewed the system?", "The audit report and its scope", "No audit yet"],
      ] },
      { kind: "prose", heading: "Reporting a concern", paragraphs: [
        "A route for reporting suspected vulnerabilities has not been published. [Placeholder: security contact address and disclosure process.]",
        "If you are assessing the product for your company, the pages on tenant isolation, payments and audit logs go further into the points buyers usually raise first.",
      ] },
    ],
    faqs: [
      ["Has BookACall passed a security audit?", "No. An audit is planned before production launch, and no result exists today."],
      ["Does the design store card numbers?", "No. Card details and CVV codes are not to be stored; payment goes through hosted checkout or approved tokenisation."],
      ["Can I run my own penetration test?", "No arrangement for customer testing has been described. [Placeholder: testing permission policy.] Never probe a system without written permission."],
      ["Is any control here guaranteed to prevent a breach?", "No. These are requirements intended to reduce risk, and no design removes it entirely."],
    ],
    related: ["/trust-and-support/data-protection", "/trust-and-support/payment-security", "/trust-and-support/compliance-overview"],
  },
  "/trust-and-support/privacy-overview": {
    title: "Privacy Overview", heading: "Who would see what about you",
    description: "A plain summary of the information BookACall is designed to handle and who can see it. This is not the legal privacy policy.",
    lead: "This overview explains the intended flow of personal information. It is not a privacy policy and creates no legal terms. [Placeholder: link to the approved privacy policy.]",
    sections: [
      { kind: "cards", heading: "If you are a customer", intro: "Booking is designed to work without an account.", items: [
        ["What you would type", "Name, email address, mobile number with country code, topic, a description and any questions the consultant adds."],
        ["Who it is for", "The consultant you book needs it to prepare. Authorised administrators may also see booking records."],
        ["How you get back to it", "A secure link opens your booking details, so keep that message private."],
        ["Feedback afterwards", "You are meant to be able to submit a rating and feedback. Where that text will appear has not been settled."],
      ] },
      { kind: "cards", heading: "If you are a consultant", items: [
        ["Profile information", "Biography, expertise, languages and links appear according to whether the profile is public, unlisted or hidden."],
        ["Calendar information", "Busy times are read to block slots. Private event descriptions are never to be shown to customers."],
        ["Earnings information", "Intended for you and for roles permitted to view company payment reports."],
      ] },
      { kind: "table", heading: "Audience by item", intro: "The intended reach of common information. Final screens may narrow it.", columns: ["Item", "Intended audience"], rows: [
        ["Consultant name, photo and services", "Visitors to a public or unlisted page"],
        ["Customer contact details", "The booked consultant and authorised roles"],
        ["Private calendar event details", "Not shown to customers"],
        ["Zoom host start link", "Never shown to customers"],
        ["Card number and CVV", "Not stored by the platform"],
        ["Company reports", "That company's permitted roles and platform administration"],
      ] },
      { kind: "list", heading: "Outside services that may be involved", intro: "Depending on configuration, some information has to pass to another provider.", items: ["A payment gateway, to take payment", "Google or Zoom, to create a meeting", "Google or Outlook calendars, to check conflicts", "An email service, and optionally WhatsApp or SMS, to send messages"] },
      { kind: "prose", heading: "Choosing what to share", paragraphs: [
        "A booking description should give the consultant enough to prepare and no more. For example, a hypothetical customer seeking pricing advice could describe the kind of product and the decision they face, without pasting a client list or contract.",
        "Consultants shape this too. Every extra questionnaire item asks a stranger to hand over information before they have met you, so ask only what you will use.",
      ] },
      { kind: "prose", heading: "If you want something changed", paragraphs: [
        "A wrong phone number or an outdated biography is a different request from asking for records to be erased. Say which you mean, and who the booking was with. No formal request route exists yet, and what can be removed may be limited by accounting duties.",
      ] },
      { kind: "prose", heading: "Still to be decided", paragraphs: [
        "[Placeholder: legal entity responsible for data, lawful bases, retention periods, international transfers and how to make a privacy request.]",
        "The specification requires privacy and data protection obligations to be implemented for operating regions. Which obligations apply has not been confirmed here.",
      ] },
    ],
    faqs: [
      ["Is this the privacy policy?", "No. It is an explanatory summary; the binding policy has yet to be written and approved."],
      ["Does choosing an unlisted profile make it private?", "Not entirely. Anyone holding the direct link can still open it, so share that link deliberately."],
      ["Will my consultation be recorded or transcribed?", "Automatic transcription is only a roadmap idea, and only where consented. A consultant using a meeting tool's own recording should ask you first."],
      ["Can my employer see consultations I book as a customer?", "The platform design gives your employer no view of them merely because of where you work. Using a work email or calendar may still expose details through your employer's own systems."],
    ],
    related: ["/trust-and-support/data-management", "/trust-and-support/calendar-data-security", "/trust-and-support/data-protection"],
  },
  "/trust-and-support/data-protection": {
    title: "Data Protection", heading: "Safeguards for data in storage and in use",
    description: "How BookACall is designed to protect stored and transmitted data, including tokens, secrets, masking and backups.",
    lead: "Privacy is about who should have information. Data protection is the engineering that keeps it that way. These are the planned measures.",
    sections: [
      { kind: "table", heading: "Protection by type of data", columns: ["Data", "Planned handling"], rows: [
        ["Passwords", "Stored only as hashes, never as readable text"],
        ["Calendar and meeting tokens", "Encrypted before they are stored"],
        ["Card details and CVV", "Not stored by the platform at all"],
        ["API keys and provider secrets", "Held in secure environment or secrets management, outside source code"],
        ["Sensitive values on screen", "Masked where the full value is not needed"],
        ["Amounts and timestamps", "Precise money formats and UTC times, so records stay unambiguous"],
      ] },
      { kind: "cards", heading: "At each point a record passes", items: [
        ["Travelling", "HTTPS is required, so information is encrypted between the browser and the service."],
        ["Arriving", "Requests are to be validated, with defences against injected scripts, forged requests and SQL injection."],
        ["Resting", "Database constraints keep records consistent, and sensitive tokens receive encryption."],
        ["Leaving", "Exports and API responses are to respect the same role and company limits as the screens."],
      ] },
      { kind: "prose", heading: "Uploads and inputs", paragraphs: [
        "Consultants upload photographs and companies upload logos. Those files are an entry point, so secure upload handling is required.",
        "Customers type free text into booking forms. A description field should be displayed as text and never executed, which is the job of cross-site scripting defences.",
      ] },
      { kind: "steps", heading: "Planning for loss", intro: "Protection also means being able to recover.", items: [
        ["Take backups automatically", "Backups should not depend on someone remembering to run them."],
        ["Write the recovery procedure", "Disaster recovery steps and rollback are listed as required documents."],
        ["Rehearse restoring", "We recommend testing a restore, since an untested backup is only a hope. [Placeholder: restore test schedule.]"],
        ["Reconcile afterwards", "After any restore, payments and calendar events would need comparing with the providers, because those systems carried on independently."],
      ] },
      { kind: "prose", heading: "Least data, least exposure", paragraphs: [
        "A consultant who adds intake questions decides what the platform will end up holding. Before adding one, ask whether the answer changes how you prepare. If it does not, leave it out.",
        "As a hypothetical example, a mentor could ask which stage a project has reached. Asking for a date of birth or an identity number would add risk without improving the session.",
      ] },
      { kind: "table", heading: "Questions for a data protection review", intro: "Settle these before relying on the safeguards.", columns: ["Question", "Current answer"], rows: [
        ["Who holds the encryption keys?", "Not described"],
        ["How are secrets replaced after exposure?", "No rotation procedure published"],
        ["Who can read production data?", "Operator access rules not defined"],
        ["Are uploaded files scanned?", "Only secure upload handling is required; method undecided"],
      ] },
      { kind: "list", heading: "What you can do",intro: "Technical safeguards cannot undo careless sharing.", items: ["Leave passwords and identity numbers out of booking descriptions", "Do not upload a photograph that shows documents or screens in the background", "Delete downloaded reports from shared computers", "Keep API keys out of email, chat and code repositories", "Remove access for colleagues who have left"] },
    ],
    faqs: [
      ["Where will data be hosted?", "[Placeholder: hosting provider and region.] Neither has been confirmed."],
      ["How often will backups run and how long are they kept?", "[Placeholder: backup frequency and retention.] Only the need for automated backups is specified."],
      ["Is data encrypted while stored in the database?", "Encryption is specified for OAuth tokens, and passwords are hashed. Wider encryption of stored records has not been stated."],
      ["What happens if a security incident occurs?", "[Placeholder: incident response and notification process.] No procedure has been published."],
    ],
    related: ["/trust-and-support/security-overview", "/trust-and-support/data-management", "/trust-and-support/account-security"],
  },
  "/trust-and-support/multi-tenant-security": {
    title: "Multi-Tenant Security", heading: "Many companies, one platform, separate data",
    description: "How BookACall is designed to keep each company's users, bookings, payments and settings isolated from other companies.",
    lead: "Several companies are meant to share one BookACall deployment. The design rule is that a company administrator can reach only their own company's records.",
    sections: [
      { kind: "prose", heading: "Where the boundary is enforced", paragraphs: [
        "Hiding another company's rows in the browser is not isolation. The specification says company data must never rely on frontend filtering.",
        "The server is to apply the company scope to each request, with tenant identifiers in the database. Editing a web address or an ID in a request should return nothing from another company.",
      ] },
      { kind: "list", heading: "What belongs to a company", intro: "These records are scoped to the company that owns them.", items: ["Members and their roles", "Company bookings and consultation activity", "Payment records, reports and gateway settings", "Branding and company configuration", "Notification settings", "Company-level integrations"] },
      { kind: "table", heading: "Attempts the design should refuse", intro: "Hypothetical situations, with the intended result.", columns: ["Attempt by a Company A administrator", "Intended result"], rows: [
        ["Changes an ID in the address to a Company B booking", "No record is returned"],
        ["Sends an API request naming Company B", "The request is rejected"],
        ["Exports a report with a very wide date range", "Only Company A rows appear"],
        ["Tries to change Company B's gateway settings", "The action is refused"],
        ["Looks up a shared consultant's Company B calls", "Those calls are not visible"],
      ] },
      { kind: "cards", heading: "The awkward cases", items: [
        ["One person, two companies", "A consultant can hold several memberships under a single account. Each company controls visibility and permissions only for its own relationship."],
        ["Personal versus company profile", "Where necessary these are kept separate, so a company does not automatically gain a view of independent work."],
        ["Exports", "A CSV, Excel or PDF report must obey the same company and role limits as the screen."],
        ["Platform administration", "The Platform Super Admin has central visibility, which is why that role needs strong sign-in and logging."],
      ] },
      { kind: "steps", heading: "How an administrator could verify it", intro: "A suggested acceptance check once test access exists.", items: [
        ["Create two test companies", "Give each an administrator, one consultant and a booking."],
        ["Sign in as the first", "Walk through bookings, payments, reports and settings."],
        ["Try the second company's references", "Substitute them into addresses and requests."],
        ["Repeat with exports and integrations", "Screens are not the only way data leaves."],
        ["Record what you saw", "Keep the results with your procurement notes."],
      ] },
      { kind: "prose", heading: "Integrations and automated access", paragraphs: [
        "The company boundary has to hold for machines as well as people. API credentials, webhook destinations and ecosystem integrations should deliver only the owning company's events. A hypothetical website widget for one organisation must never be able to list another organisation's bookings, however its request is edited.",
      ] },
      { kind: "prose", heading: "Proving it", paragraphs: [
        "A named test case has a company user deliberately attempt to access another company's data. The release criteria require company data to be securely isolated. Neither has been demonstrated yet.",
      ] },
    ],
    faqs: [
      ["Does each company get its own database?", "That is not specified. The requirement is company-level isolation, whichever storage layout is chosen."],
      ["Can a company admin see a member's bookings for another company?", "The design says no: administrators are limited to their own company's data."],
      ["Do independent consultants sit inside a company?", "The structure shows independent consultants alongside companies. They are not members of anyone else's organisation unless they also join one."],
      ["Will a public profile reveal which company data exists?", "A public page is meant to show profile details such as company affiliation, not the company's bookings, payments or settings."],
    ],
    related: ["/trust-and-support/role-based-security", "/trust-and-support/audit-logs", "/business/multi-company-management"],
  },
  "/trust-and-support/role-based-security": {
    title: "Role-Based Security", heading: "Permissions follow the job, not the person",
    description: "The planned BookACall roles, what each may and may not do, and how to assign them with the least access needed.",
    lead: "Role-based access control decides what a signed-in person may do. Four kinds of user are defined, and customers can act without signing in at all.",
    sections: [
      { kind: "table", heading: "Reach of each role", columns: ["Role", "Can reach", "Should not reach"], rows: [
        ["Platform Super Admin", "All companies, platform settings, audit logs", "Card data, which is not stored"],
        ["Company Admin", "Own company's team, bookings, reports and settings", "Any other company's records"],
        ["Consultant", "Own profile, services, availability, bookings and earnings", "Colleagues' private records without permission"],
        ["Customer", "Public profiles and their own booking through a secure link", "Other customers' details"],
      ] },
      { kind: "cards", heading: "Actions that deserve a second thought", intro: "Where a wrongly granted permission would hurt most.", items: [
        ["Payment configuration", "Whoever edits gateway settings affects where revenue goes."],
        ["Invitations and roles", "The ability to add people or raise their access can undo every other restriction."],
        ["Profile approval", "Approvers control what appears under the company name, where approval is enabled."],
        ["Reports and exports", "A downloaded file carries customer and revenue details outside the platform."],
      ] },
      { kind: "steps", heading: "Setting up a team sensibly", items: [
        ["List the real tasks", "Decide who invites staff, who reads revenue and who only consults."],
        ["Grant the narrowest role", "A person who only takes calls does not need company administration."],
        ["Review after changes", "When someone moves team or leaves, adjust the membership the same day."],
        ["Keep admins few", "Each administrator account is another target and needs multi-factor sign-in."],
      ] },
      { kind: "prose", heading: "A worked example", paragraphs: [
        "Imagine a hypothetical firm where an office manager handles invitations and an accountant reconciles payments. Neither takes calls. Each would need a narrow set of permissions, and whether such finance-only access will be offered is something to confirm before rollout.",
        "If it is not, the firm has to choose between giving the accountant a broader administrator role and having an existing administrator export the payment report for them. The second keeps fewer powerful accounts, at the cost of a manual step.",
      ] },
      { kind: "prose", heading: "Checks belong on the server", paragraphs: [
        "A hidden menu item is a convenience, not a permission. Each protected action is meant to be authorised by the backend, including actions requested through the API.",
        "Department-level permissions are listed as a later enterprise feature, so do not plan a rollout that depends on them.",
      ] },
      { kind: "prose", heading: "When someone leaves", paragraphs: [
        "Departure is where roles are most often forgotten. Remove or change the membership, check whether the person held payment or invitation rights, and decide who takes over their upcoming calls. Their global account may continue for other companies or independent work, so the task is ending your relationship with it.",
      ] },
      { kind: "list", heading: "A periodic access review",intro: "A habit we suggest, not a built-in feature.", items: ["Compare the member list with your current staff list", "Confirm each administrator still needs that level", "Look for invitations that were never accepted", "Check who can change payment settings", "Note who performed the review and when"] },
    ],
    faqs: [
      ["Can one person be both consultant and company admin?", "The model assigns roles through company membership; the exact combinations offered are still to be confirmed."],
      ["Will companies be able to invent custom roles?", "Administrators are designed to assign roles and permissions. Fully custom role definitions have not been confirmed."],
      ["Does a role in one company carry into another?", "It should not. Each company is designed to control permissions for its own relationship with a person."],
      ["Who can remove the last administrator?", "That safeguard is not described. Keeping two administrators avoids depending on the answer."],
    ],
    related: ["/business/role-based-access-control", "/trust-and-support/multi-tenant-security", "/trust-and-support/multi-factor-authentication"],
  },
  "/trust-and-support/payment-security": {
    title: "Payment Security at BookACall", heading: "Money is confirmed by the provider, not the browser",
    description: "How BookACall is designed to verify payments, handle webhooks safely and avoid storing card details.",
    lead: "Two promises shape the design: the platform does not keep card details, and a booking is confirmed only after the backend verifies payment.",
    sections: [
      { kind: "steps", heading: "From checkout to confirmation", items: [
        ["Slot held", "The chosen time is reserved for a configurable period."],
        ["Customer pays", "Card entry happens through the gateway's hosted checkout or approved tokenisation."],
        ["Provider notifies", "A signed webhook arrives at the backend and its signature is checked."],
        ["Processed once", "A repeated delivery of the same event must not create a second payment or booking."],
        ["Booking confirmed", "Availability is revalidated before the status changes."],
      ] },
      { kind: "table", heading: "Situations the design must survive", columns: ["Situation", "Intended behaviour"], rows: [
        ["Someone visits the success page without paying", "Nothing is confirmed"],
        ["The webhook arrives late", "Handled safely, with availability checked again"],
        ["The same webhook arrives twice", "Second delivery has no extra effect"],
        ["Payment fails", "Booking is not confirmed and the hold can expire"],
        ["Meeting creation fails after payment", "Booking stays confirmed while creation is retried"],
      ] },
      { kind: "prose", heading: "What gets recorded", paragraphs: [
        "For reconciliation the platform is designed to keep the booking, customer, consultant and company references, the gateway transaction ID, amount, currency, gateway fee, tax, net amount, method, status, refund details and timestamps. These identify a payment without needing the card itself.",
        "Refunds are tracked separately from cancellation, so one does not silently imply the other. A booking also keeps its original price if the consultant changes rates later.",
      ] },
      { kind: "prose", heading: "Providers", paragraphs: [
        "Razorpay, Stripe and PayPal are potential providers; none is confirmed. The final choice depends on merchant country, settlement currencies, cross-border eligibility and regulation.",
        "Each provider also carries its own security obligations and terms, which the merchant account holder should read.",
      ] },
      { kind: "list", heading: "For whoever manages the merchant account", intro: "Good practice that sits outside the booking platform.", items: ["Limit who can sign in to the provider's dashboard", "Turn on the strongest sign-in the provider offers", "Never paste keys or signing secrets into chat or email", "Replace a secret if someone who knew it leaves", "Compare provider records with booking records regularly"] },
      { kind: "prose", heading: "A late notification, step by step", paragraphs: [
        "Picture a hypothetical customer who pays just as the slot hold runs out, with the provider's message arriving minutes later. The backend should verify the signature, match the payment to its booking and check whether the time is still free. If it is not, confirming would create an overlap. How the customer is then offered another time or a refund has not been defined.",
      ] },
      { kind: "prose", heading: "A tip for customers", paragraphs: [
        "Start from the consultant's booking link and be wary of anyone asking you to send card numbers or one-time codes by message.",
        "If a payment seems to have gone through but you see no confirmation, check your bank or payment app and your inbox before paying again, and keep the transaction reference.",
      ] },
    ],
    faqs: [
      ["Is BookACall PCI certified?", "No certification is claimed. The design reduces card exposure by leaving card capture to the gateway."],
      ["I was charged but see no confirmation. What happens?", "A delayed notification is an expected case. Reconciliation is planned. [Placeholder: payment support contact.]"],
      ["Can a consultant confirm my booking without payment verification?", "The business rule is that no booking is confirmed without verified payment."],
      ["Will the consultant see my card details?", "No card number or CVV is to be stored by the platform, so none is meant to be available to show a consultant."],
    ],
    related: ["/payments/payment-security", "/trust-and-support/security-overview", "/trust-and-support/troubleshooting"],
  },
  "/trust-and-support/calendar-data-security": {
    title: "Calendar Data Security", heading: "Busy or free, without exposing your diary",
    description: "What BookACall is designed to read from and write to a connected calendar, and what customers will never be shown.",
    lead: "Connecting a calendar is a matter of trust. The platform needs to know when you are occupied; your customers do not need to know why.",
    sections: [
      { kind: "cards", heading: "What the connection is for", items: [
        ["Reading busy times", "Events already in your calendar block the matching booking slots."],
        ["Creating events", "A confirmed consultation is added to the calendar."],
        ["Keeping it accurate", "Rescheduling updates the event; cancellation updates or deletes it."],
        ["Following changes", "Synchronising later calendar changes is part of the Google Calendar scope, so new commitments should be reflected."],
      ] },
      { kind: "table", heading: "What a customer sees", intro: "Hypothetical diary entries and their effect on your booking page.", columns: ["In your calendar", "On your booking page"], rows: [
        ["A dentist appointment", "That time is not offered, with no reason given"],
        ["A confidential board meeting", "Unavailable; title and attendees stay private"],
        ["An event marked free", "Treatment depends on how busy status is read; test it"],
        ["Nothing at all", "Offered only if your working hours and limits allow"],
      ] },
      { kind: "list", heading: "Handling the access itself", intro: "Requirements that apply to the connection.", items: ["Connection by OAuth, so you do not give BookACall your calendar password", "OAuth tokens encrypted in storage", "Google Calendar and Microsoft Outlook as the initial calendars", "A defined response when a calendar is disconnected"] },
      { kind: "prose", heading: "Hygiene for event details", paragraphs: [
        "Consultation events written to your calendar may carry the customer's name or topic. If colleagues can see your calendar, check its sharing settings, because those are controlled in Google or Outlook and not by BookACall. A calendar shared widely at work could reveal who has booked you, even though customers see nothing of your other events.",
        "The same applies to phone lock screens and shared meeting room displays that show your next appointment.",
      ] },
      { kind: "steps", heading: "Before you connect", items: [
        ["Choose the account", "Pick the calendar that holds your real commitments."],
        ["Check who else can see it", "Review delegates, shared views and published links."],
        ["Ask your IT team if it is a work calendar", "Your organisation may restrict outside applications."],
        ["Read the consent screen", "Approve only if the access requested makes sense to you."],
      ] },
      { kind: "table", heading: "A privacy check after connecting", intro: "Suggested checks once a connection is possible.", columns: ["Check", "What you want to see"], rows: [
        ["Open your booking page signed out", "No event names anywhere"],
        ["Add a private test event", "Only the matching time disappears"],
        ["Look at a created consultation event", "Only details you are content for calendar viewers to read"],
        ["Review connected apps at the provider", "The access you approved and nothing unfamiliar"],
      ] },
      { kind: "prose", heading: "If you disconnect", paragraphs: [
        "Disconnection is a listed edge case. Without busy times the platform cannot see outside commitments, so review upcoming slots before relying on them. The exact fallback behaviour is not yet defined.",
        "You can also revoke an app's access from your calendar provider's account settings.",
      ] },
    ],
    faqs: [
      ["Can my company administrator read my personal events?", "The design gives no reason to show private event details to others; the exact administrator views are still to be confirmed."],
      ["Which permissions will the consent screen request?", "[Placeholder: final OAuth scopes.] Review the screen presented by the provider before approving."],
      ["Does disconnecting delete events already created?", "That has not been specified. Check your calendar after disconnecting rather than assuming either way."],
      ["Are copies of my event descriptions kept?", "The storage design includes calendar events, but how much detail is retained is not stated. [Placeholder: calendar data retention.]"],
      ["Can I use the platform without connecting any calendar?", "Availability rules can be configured directly, but whether a connection is mandatory has not been decided. Without one, outside commitments would not block slots."],
    ],
    related: ["/trust-and-support/google-oauth", "/scheduling/calendar-permissions", "/features/calendar-synchronization"],
  },
  "/trust-and-support/meeting-link-security": {
    title: "Meeting Link Security", heading: "Getting the right person into the right call",
    description: "How BookACall is designed to handle Google Meet, Zoom and manual links, host start URLs and meeting access.",
    lead: "A meeting link is a key to a paid, private conversation. It should reach the two parties and no one else.",
    sections: [
      { kind: "table", heading: "Three kinds of meeting", columns: ["Option", "How the link arises", "Point to watch"], rows: [
        ["Google Meet", "Created with a calendar event after verified payment", "The customer is added as an attendee"],
        ["Zoom", "Meeting generated on the consultant's connected account", "Waiting room, and a password where applicable"],
        ["Manual link", "Supplied by the consultant", "A reused room may let a previous or next guest walk in"],
      ] },
      { kind: "cards", heading: "Rules for links", items: [
        ["Host links stay private", "A Zoom host start URL grants host control. It is to be stored securely and never exposed to a customer."],
        ["Sent after payment", "Automatic meetings are generated once payment has been verified."],
        ["Failure is visible", "If generation fails, the booking shows meeting generation pending, retries run and administrators are alerted if it persists."],
      ] },
      { kind: "steps", heading: "Running the call safely", items: [
        ["Join early as host", "Check that you are using the link for this booking."],
        ["Hold guests in the waiting room", "Admit only the person you expect."],
        ["Confirm identity gently", "If the display name is unfamiliar, ask for the booking reference before discussing anything private."],
        ["Close the room afterwards", "End the meeting for everyone rather than simply leaving."],
      ] },
      { kind: "list", heading: "Good habits with the link itself", intro: "Things the platform cannot do for you.", items: ["Do not post your join link publicly or forward it to a group", "Prefer a fresh room over one permanent personal room", "Avoid sharing screenshots that show the meeting address", "Ask before recording, and follow the rules that apply to you"] },
      { kind: "table", heading: "If something is wrong during the call", columns: ["Situation", "Reasonable response"], rows: [
        ["An unknown person is waiting", "Do not admit them; check with your customer by email"],
        ["A stranger is already inside", "Pause the discussion and remove them"],
        ["The customer cannot get in", "Check the waiting room and resend the join link, never the host link"],
        ["A host link was shared by mistake", "End that meeting and create a new one"],
      ] },
      { kind: "prose", heading: "Rescheduling and changed plans", paragraphs: [
        "When a call moves, the calendar event is to be updated. Both parties should rely on the most recent message and discard older invitations.",
        "If a link has clearly been exposed to strangers, a consultant may prefer to issue a fresh room and tell the customer directly through the address on the booking.",
      ] },
      { kind: "prose", heading: "A hypothetical back-to-back problem", paragraphs: [
        "A consultant uses one manual room for every call. The 10 o'clock conversation runs over, and the 10:30 customer joins in the middle of it, hearing details that were not meant for them. A waiting room, a buffer between bookings or a separate link per call would each reduce that risk.",
      ] },
    ],
    faqs: [
      ["Can someone else join if the customer forwards the link?", "Possibly, depending on the meeting settings. A waiting room lets the host decide who enters."],
      ["What happens to the link when a booking is cancelled?", "The calendar event is updated or deleted. Whether each provider's link stops working needs to be confirmed."],
      ["Can a customer bring a colleague?", "The first release is built around individual consultations; group sessions are a roadmap item. Agree any extra attendee with the consultant beforehand."],
      ["Is the call itself encrypted by BookACall?", "The call runs on the meeting provider's service, not on BookACall, so check that provider's own security information."],
    ],
    related: ["/features/automatic-meeting-generation", "/integrations/zoom", "/integrations/google-meet"],
  },
  "/trust-and-support/account-security": {
    title: "Account Security", heading: "Keeping your consultant account yours",
    description: "Practical account safety for BookACall consultants and administrators, with the protections the design requires.",
    lead: "A consultant account controls prices, availability and a public link. Accounts are not open yet, but this is how protecting one is meant to work.",
    sections: [
      { kind: "prose", heading: "Why this account is worth attacking", paragraphs: [
        "Someone inside a consultant account could try to alter prices, redirect attention to a different meeting link or read customer details. Administrator accounts reach further still, across a whole team.",
        "That is why the specification pairs sign-in protection with audit logging of important administrative actions.",
      ] },
      { kind: "cards", heading: "Protections on the platform side", items: [
        ["Hashed passwords", "The stored value cannot simply be read back."],
        ["Brute-force protection", "Repeated guessing should be slowed or blocked."],
        ["Expiring sessions", "An abandoned sign-in should not remain valid forever."],
        ["Multi-factor sign-in", "Required for administrators and optional for others."],
      ] },
      { kind: "list", heading: "Habits on your side", intro: "These matter on any service, including this one once it opens.", items: ["Use a password you use nowhere else, ideally from a password manager", "Turn on a second factor when it is offered", "Protect the email inbox that would receive reset messages", "Sign out on shared or borrowed computers", "Check the address bar before typing a password"] },
      { kind: "table", heading: "Warning signs", intro: "Hypothetical clues and a first response.", columns: ["You notice", "First response"], rows: [
        ["A price you did not set", "Secure the account, then check recent bookings"],
        ["A reset email you did not request", "Do not click it; check your inbox security"],
        ["Availability opened at odd hours", "Review rules and connected calendars"],
        ["A customer asks about a payment request you never sent", "Warn them not to pay and tell an administrator"],
      ] },
      { kind: "steps", heading: "If you suspect someone got in", intro: "A sensible order of action.", items: [
        ["Secure your email", "Change that password first, since resets go there."],
        ["Change the account password", "End other sessions if the option exists."],
        ["Review what could be altered", "Check prices, services, payment settings, connected calendars and profile text."],
        ["Tell an administrator", "A company admin can check access. [Placeholder: platform support contact.]"],
      ] },
      { kind: "list", heading: "A ten minute check to repeat now and then", intro: "A suggested routine for when your account exists.", items: ["Confirm the recovery email is still yours", "Review connected calendars, meeting accounts and payment settings", "Compare prices and durations with what you intend to charge", "Check that your visibility setting is the one you chose", "Remove saved sign-ins from devices you no longer use", "Make sure your second factor still works"] },
      { kind: "prose", heading: "Messages that try to rush you", paragraphs: [
        "A hypothetical email warns that your booking page will be removed today unless you sign in through its link. Urgency is the tactic. Open the site from your own bookmark instead, and never reply with a password or code.",
      ] },
      { kind: "prose", heading: "Leaving a role or a device", paragraphs: [
        "Before handing back a work laptop or phone, sign out and remove saved passwords. If you leave a company, an administrator should adjust your membership, while any independent profile of yours is a separate matter.",
      ] },
    ],
    faqs: [
      ["Will there be a list of signed-in devices?", "Session management is required, but a device list for users has not been specified."],
      ["Do customers need to secure an account?", "Booking needs no account. Customers should protect the secure booking link in their email instead."],
      ["Can two people share one consultant login?", "Avoid it. Shared credentials make it impossible to tell who changed something and weaken any second factor."],
      ["Will I be told about a sign-in from somewhere new?", "No such alert is described in the specification."],
    ],
    related: ["/trust-and-support/authentication", "/trust-and-support/multi-factor-authentication", "/application/login"],
  },
  "/trust-and-support/authentication": {
    title: "Authentication", heading: "How sign-in is planned to work",
    description: "The sign-in methods planned for BookACall: email and password, Google OAuth, optional MFA and session management.",
    lead: "Authentication answers one question: is this really you? No sign-in system is live yet; this describes the planned methods.",
    sections: [
      { kind: "table", heading: "Methods in the specification", columns: ["Method", "Who it suits", "Status in the design"], rows: [
        ["Email and password", "Anyone with an email address", "Planned"],
        ["Google sign-in", "People who already use a Google account", "Planned"],
        ["Second factor", "Administrators especially", "Optional, required for admins"],
        ["Single sign-on", "Larger organisations", "Roadmap only"],
      ] },
      { kind: "cards", heading: "Choosing between password and Google", items: [
        ["Pick a password if", "You want your sign-in independent of any other account, and will use a password manager."],
        ["Pick Google if", "You already protect that account well and would rather not manage another secret."],
        ["Think about leaving", "A method tied to an employer's address may stop working when the job ends."],
      ] },
      { kind: "prose", heading: "Authentication is not authorisation", paragraphs: [
        "Signing in proves identity. What you may then see is decided separately by your role and company membership.",
        "One person with memberships in several companies keeps a single global account, so they should not need duplicate logins.",
      ] },
      { kind: "prose", heading: "Sessions and shared devices", paragraphs: [
        "After sign-in, a session keeps you recognised so you do not repeat the password on every screen. The design calls for session management and expiry. A shorter session is safer on shared hardware and more annoying on a personal one, so the final duration is a trade-off the team still has to settle and publish.",
        "Passwords are to be hashed, and repeated guessing is to be resisted through brute-force protection.",
      ] },
      { kind: "list", heading: "Who does not sign in", intro: "Not every visitor needs credentials.", items: ["Customers booking a consultation", "Visitors browsing a public profile", "Customers opening booking details through their secure link"] },
      { kind: "prose", heading: "Machines authenticate too", paragraphs: [
        "Integration endpoints must require authentication, authorisation, request validation and rate limiting, and webhook events must carry verifiable signatures. API access for people building on the platform is separate from a person's password.",
        "A developer should plan to store API credentials on a server, never in a web page or mobile app where visitors could read them.",
      ] },
      { kind: "steps", heading: "What a sign-in is expected to involve", intro: "A conceptual sequence, not a finished screen flow.", items: [
        ["Identify yourself", "Give your email and password, or continue through Google."],
        ["Pass any second check", "Administrators must, and others may have chosen to."],
        ["Receive a session", "The service remembers you for a limited period."],
        ["Be authorised per action", "Your role is checked when you open or change something."],
        ["Leave", "Signing out or expiry ends the session."],
      ] },
      { kind: "prose", heading: "A hypothetical job change", paragraphs: [
        "A consultant registered with a work address, then moves employer. If that mailbox is closed, password recovery by email would fail. Anyone whose practice outlasts a job should think about which address anchors the account, and ask whether changing it will be supported.",
      ] },
      { kind: "table", heading: "Decisions still open",intro: "These need answers before accounts open.", columns: ["Topic", "State"], rows: [
        ["Password rules", "[Placeholder: minimum requirements]"],
        ["Session lifetime", "Not decided"],
        ["Lockout thresholds", "Not decided"],
        ["Account recovery", "Process not yet defined"],
      ] },
    ],
    faqs: [
      ["Can I sign in with a social network other than Google?", "No other social sign-in is specified."],
      ["Is single sign-on available for enterprises?", "No. SSO appears on the future enterprise roadmap."],
      ["Are passwordless email links supported?", "Passwordless sign-in is not specified. The planned methods are email with a password and Google."],
      ["Will optional customer accounts use the same sign-in?", "Customer registration is only mentioned as a possible addition, so its sign-in method has not been designed."],
    ],
    related: ["/trust-and-support/google-oauth", "/trust-and-support/account-security", "/application/sign-up"],
  },
  "/trust-and-support/google-oauth": {
    title: "Google OAuth", heading: "Two different permissions that both say Google",
    description: "The difference between signing in with Google and connecting Google Calendar in BookACall, and how to revoke access.",
    lead: "Using Google to sign in and letting BookACall work with your calendar are separate decisions. Neither is live yet.",
    sections: [
      { kind: "table", heading: "Sign-in compared with calendar connection", columns: ["Question", "Google sign-in", "Calendar connection"], rows: [
        ["Purpose", "Prove who you are", "Block busy times and manage events"],
        ["Who needs it", "Only those who prefer it", "Consultants using Google Calendar or Meet"],
        ["Effect of skipping", "Use email and password", "No automatic conflict check or Meet creation"],
      ] },
      { kind: "steps", heading: "What an OAuth approval looks like", items: [
        ["You start the connection", "BookACall sends you to Google."],
        ["Google shows the request", "Read which account is selected and what access is asked for."],
        ["You approve or decline", "Your Google password is entered with Google, not with BookACall."],
        ["A token is returned", "The design requires stored OAuth tokens to be encrypted."],
      ] },
      { kind: "cards", heading: "What a token is, in plain terms", items: [
        ["A limited pass", "It lets an application act within the access you approved, without holding your password."],
        ["Something to protect", "Anyone who stole it might use that access, which explains the encryption requirement."],
        ["Something you can cancel", "Removing the app at Google is meant to end the pass."],
      ] },
      { kind: "prose", heading: "Choosing the right account", paragraphs: [
        "People often have a personal and a work Google account. Connect the calendar that really holds your commitments, or the platform may offer times you cannot keep.",
        "Work accounts may be restricted by an organisation's Google administrator, who might need to approve the app.",
        "A hypothetical consultant might sign in with a personal address but connect a work calendar. Whether the two may differ has not been decided, so check what the finished screens allow.",
      ] },
      { kind: "list", heading: "Questions to ask before approving", intro: "If any answer is no, cancel. Declining is harmless.", items: ["Does the account shown match the one you intended?", "Does each requested permission relate to something you want BookACall to do?", "Is the page really on Google's domain?", "Did you start this connection yourself?", "Are you allowed to connect this account to outside software?"] },
      { kind: "table", heading: "If the approval does not go through", intro: "Likely causes to rule out.", columns: ["What happens", "Possible reason", "Next move"], rows: [
        ["Google blocks the request", "Organisation policy", "Ask your Google administrator"],
        ["The wrong account appears", "Several signed-in profiles", "Cancel and switch account"],
        ["You return without a connection", "Access declined or interrupted", "Start the connection again"],
        ["Busy times look incomplete", "Commitments live in another calendar", "Check which calendar you connected"],
      ] },
      { kind: "prose", heading: "Taking access back", paragraphs: [
        "You can remove third-party access in your Google account settings at any time. Afterwards, check your availability, because busy-time checks will stop.",
        "Look at upcoming consultations too. A Meet link or calendar event created earlier may no longer be updated when a call is moved or cancelled.",
      ] },
    ],
    faqs: [
      ["Does signing up with Google connect my calendar automatically?", "The two are described separately here and should be treated as separate consents. [Placeholder: final consent flow.]"],
      ["Has Google verified the BookACall app?", "No verification or approval is claimed."],
      ["Do customers have to approve Google access to book?", "No. A customer enters contact details on the booking form; calendar connection is something consultants do."],
      ["Which exact scopes will be requested?", "[Placeholder: list of Google OAuth scopes.] They have not been fixed."],
      ["Will removing access at Google also delete my BookACall account?", "No such link is described. Revoking permission and closing an account are different actions, and account closure has not been specified."],
      ["Should I revoke access if I only want to pause bookings?", "That is probably more than you need. Changing visibility or adding unavailable dates is designed to stop bookings without touching the connection."],
    ],
    related: ["/application/google-sign-up", "/trust-and-support/calendar-data-security", "/integrations/google-calendar"],
  },
  "/trust-and-support/multi-factor-authentication": {
    title: "Multi-Factor Authentication", heading: "A second check when a password is not enough",
    description: "How multi-factor authentication is planned for BookACall: required for administrators, optional for others.",
    lead: "A stolen password alone should not open an administrator account. MFA is part of the design and is not yet available to use.",
    sections: [
      { kind: "cards", heading: "Who it applies to", items: [
        ["Platform administrators", "Required. This role can reach every company."],
        ["Company administrators", "Required as administrators. They control team access and payment settings."],
        ["Consultants", "Optional, and worth enabling because the account sets prices and holds customer details."],
        ["Customers", "Not applicable to account-free booking."],
      ] },
      { kind: "prose", heading: "What a second factor is", paragraphs: [
        "A password is something you know. A second factor is typically something you have, such as a code from an app or a hardware key.",
        "[Placeholder: supported factor types.] The specification does not choose between authenticator apps, security keys, email or SMS codes.",
      ] },
      { kind: "steps", heading: "Preparing your administrators", intro: "Work to do before any rollout.", items: [
        ["Name at least two administrators", "One lost device should not lock out the whole organisation."],
        ["Agree which devices are used", "Prefer one the person controls and keeps locked."],
        ["Explain the one-time code rule", "Nobody should share a code with anyone who asks for it."],
        ["Write down the recovery route", "Decide who is contacted and how identity is checked."],
      ] },
      { kind: "table", heading: "Hypothetical situations to plan", columns: ["Situation", "Question to settle"], rows: [
        ["An administrator replaces their phone", "Can the factor be moved before the old one is wiped?"],
        ["The only administrator is travelling without the device", "Who else can act in the meantime?"],
        ["A caller claims to have lost access", "How is the person verified before a reset?"],
        ["A consultant is promoted to administrator", "When does the second factor become compulsory?"],
      ] },
      { kind: "list", heading: "Decisions to settle before launch", intro: "These affect how usable and safe MFA is in practice.", items: ["How a person recovers after losing their phone", "Whether recovery codes are issued", "Who can reset another administrator's factor, and how that is logged", "Whether a company can require it for every member", "How often a trusted browser is asked again"] },
      { kind: "prose", heading: "Explaining it to a reluctant colleague", paragraphs: [
        "The usual objection is the extra seconds at sign-in. Answer with what the account controls: team membership, other people's customer details and where consultation money is collected. Agree a time to set it up together, check that sign-in works before the old session closes, and give the person someone to call if the device goes missing.",
      ] },
      { kind: "prose", heading: "Where it does not help", paragraphs: [
        "A second factor does little against someone who persuades you to approve a prompt or read out a code. It also does not protect a booking link you have shared publicly, which is meant to be open.",
        "Treat it as one layer beside unique passwords, narrow roles and review of administrative changes.",
      ] },
    ],
    faqs: [
      ["Can an administrator turn MFA off?", "The requirement is MFA for administrators, so the design does not intend them to opt out."],
      ["Will SMS codes be offered?", "Not decided. SMS is an optional integration for messaging and is not specified as a factor."],
      ["If I sign in with Google, does Google's second step count?", "How an external sign-in interacts with the platform's own requirement has not been defined."],
      ["Is a second factor needed for every consultant?", "It is optional outside administrator roles. A company that wants it everywhere should ask whether enforcement will be possible."],
      ["Does a second factor slow customers down?", "It should not affect them. Customers book without an account, so there is no sign-in for a second step to attach to."],
      ["Can one device serve two administrators?", "Each person should have their own factor. Sharing a device blurs who approved a sign-in."],
    ],
    related: ["/trust-and-support/account-security", "/trust-and-support/authentication", "/trust-and-support/role-based-security"],
  },
  "/trust-and-support/audit-logs": {
    title: "Audit Logs", heading: "A record of who changed what",
    description: "The audit logging planned for BookACall: important administrative actions, who reviews them and what to look for.",
    lead: "One business rule is direct: every important administrative action must be logged. The logs themselves are not yet built.",
    sections: [
      { kind: "list", heading: "Actions likely to count as important", intro: "Our reading of administrative work in the specification; the final event list is to be confirmed.", items: ["Creating or deactivating a company", "Inviting people and changing roles", "Changing payment gateway or commission settings", "Approving or rejecting consultant profiles", "Handling refunds and disputes", "Editing notification templates", "Managing API credentials and integrations"] },
      { kind: "table", heading: "What a useful entry answers", intro: "A proposed shape, not a confirmed schema.", columns: ["Question", "Example"], rows: [
        ["Who", "A company administrator account"],
        ["Did what", "Changed a member's role"],
        ["To what", "One membership in that company"],
        ["When", "A UTC timestamp"],
        ["Before and after", "Previous role and new role, with sensitive values masked"],
      ] },
      { kind: "prose", heading: "A question a log should settle", paragraphs: [
        "Suppose a hypothetical consultant finds their profile hidden and does not remember doing it. A useful record would show whether an administrator changed visibility, which account did so and when.",
        "Without that, the team can only guess, and an honest mistake looks the same as misuse.",
      ] },
      { kind: "steps", heading: "Investigating an unexpected change", intro: "A method that works with any adequate record.", items: [
        ["Fix the time window", "Note when things were last correct and when the problem was seen."],
        ["Convert the zone", "Compare local recollections with UTC timestamps."],
        ["Find the related entries", "Search by the affected person, setting or booking."],
        ["Ask the account holder", "Confirm whether they made the change before assuming intrusion."],
        ["Act and note it", "Correct the setting, secure accounts if needed and record what was found."],
      ] },
      { kind: "table", heading: "Telling records apart", intro: "Several kinds of history are planned or implied; each answers something else.", columns: ["Record", "Answers"], rows: [
        ["Audit log", "Which person took an important administrative action"],
        ["Payment history", "What was paid, refunded and when"],
        ["Booking status", "Where a consultation stands"],
        ["Application logs", "What the software was doing when an error occurred"],
        ["Webhook delivery records", "Whether an outside system was sent an event"],
      ] },
      { kind: "prose", heading: "What should stay out of entries", paragraphs: [
        "A log that copies passwords, tokens or full personal details becomes a second target. Masking is a stated security requirement, so entries should identify what changed without reproducing secrets. For a replaced gateway key, the fact and the actor matter; the key itself does not belong there.",
      ] },
      { kind: "prose", heading: "Who reads them", paragraphs: [
        "Reviewing audit logs is listed as a Platform Super Admin permission. Whether company administrators get a view of their own company's entries has not been specified.",
        "Enterprise audit reports are a roadmap item and are not part of the first release.",
      ] },
      { kind: "cards", heading: "Logs are not monitoring", intro: "A log explains events after the fact. Someone still has to look.", items: [
        ["After staff changes", "Check that role changes match what was agreed."],
        ["After payment changes", "Confirm that the person who edited gateway settings was meant to."],
        ["Shared accounts", "They defeat the record, since an entry cannot say which human acted."],
      ] },
    ],
    faqs: [
      ["How long are audit entries kept?", "[Placeholder: audit log retention period.]"],
      ["Can an administrator delete an entry?", "Tamper resistance is not described in the specification and needs to be decided."],
      ["Is every customer booking written to the audit log?", "The rule concerns important administrative actions. Booking history is carried by booking records and statuses."],
      ["Can logs be exported?", "Report exports are planned, but exporting audit entries specifically is not described."],
      ["Will I be alerted when something sensitive changes?", "Alerting from audit entries is not specified. Plan on reviewing them rather than waiting to be told."],
    ],
    related: ["/trust-and-support/role-based-security", "/trust-and-support/compliance-overview", "/business/organization-administration"],
  },
  "/trust-and-support/compliance-overview": {
    title: "Compliance Overview", heading: "No certifications claimed",
    description: "BookACall holds no stated certifications. See which obligations need assessment for India, UAE and global use.",
    lead: "BookACall is in development and claims no compliance status or certification. This page lists what still has to be assessed.",
    sections: [
      { kind: "prose", heading: "What the specification says", paragraphs: [
        "Applicable privacy and data protection requirements are to be implemented for the operating regions. The target markets are India, the UAE and global customers.",
        "That is a requirement to do the work, not evidence that it has been done. [Placeholder: legal assessment of applicable laws.]",
      ] },
      { kind: "table", heading: "Areas awaiting assessment", columns: ["Area", "Question to answer", "State"], rows: [
        ["Privacy law", "Which regimes apply to which users?", "Not assessed here"],
        ["Payments", "What do the chosen gateway and regulators require?", "Gateway not selected"],
        ["Tax and invoicing", "What must an invoice show in each market?", "To be confirmed"],
        ["Marketing and messaging", "What consent do email, WhatsApp or SMS need?", "To be confirmed"],
        ["Independent attestations", "Is any certification being pursued?", "None claimed"],
      ] },
      { kind: "cards", heading: "A design feature is not a legal finding", items: [
        ["Tenant isolation", "Is an engineering requirement. It does not by itself satisfy any particular law."],
        ["Audit logging", "Can support an investigation, but retention and access rules still need deciding."],
        ["No card storage", "Narrows exposure to card data without amounting to a certification."],
        ["Planned security testing", "Shows intent to check. Only published results would show what was found."],
      ] },
      { kind: "list", heading: "Responsibilities that stay with you", intro: "Using a platform does not transfer your own duties.", items: ["Professional licences or registrations your advice requires", "Confidentiality duties toward your clients", "Tax treatment of your consultation income", "Your own company's rules on outside or paid advisory work"] },
      { kind: "prose", heading: "Questions to bring to your adviser", paragraphs: [
        "Which country is your business registered in, and where are your customers? Will consultations touch health, legal or financial information that carries extra duties? Do you need records kept for a set period? Do you need a signed data processing agreement before staff use an outside tool?",
        "Answers vary by organisation, and this page gives no legal advice.",
      ] },
      { kind: "prose", heading: "A hypothetical cross-border booking", paragraphs: [
        "A consultant in the UAE sells a call to a customer in India, paid in USD. That one booking raises questions about whose privacy rules reach the data, whether the merchant account may accept the payment, what the invoice must show and how the income is taxed. A booking tool cannot settle them; qualified advisers in the relevant places can.",
      ] },
      { kind: "steps", heading: "For procurement teams",intro: "How to run a review while documents are missing.", items: [
        ["List your mandatory requirements", "Separate conditions for approval from preferences."],
        ["Mark what is unanswered", "No questionnaire, data processing terms or audit report is published yet. [Placeholder: compliance document request process.]"],
        ["Check roadmap dependencies", "SSO and enterprise audit reports are not first-release items."],
        ["Set a revisit point", "Reassess when written terms and test evidence exist, not on the strength of this page."],
      ] },
    ],
    faqs: [
      ["Is BookACall compliant with GDPR or similar laws?", "No such claim is made. Assessment and legal review are outstanding."],
      ["When will certifications be available?", "None has been announced, and no date is given."],
      ["Can we choose the region where our data is stored?", "A choice of data region is not specified. [Placeholder: hosting location.]"],
      ["Does using BookACall make my consultations compliant?", "No. Your professional, tax and contractual duties depend on what you do and where, whichever tool takes the booking."],
      ["Is a data processing agreement available?", "None is published. [Placeholder: data processing terms.] Ask for it before handling personal data if your organisation requires one."],
    ],
    related: ["/trust-and-support/privacy-overview", "/trust-and-support/security-overview", "/trust-and-support/data-management"],
  },
  "/trust-and-support/data-management": {
    title: "Data Management", heading: "The life of a booking record",
    description: "How BookACall records are designed to be kept, changed, exported and removed, and which questions remain open.",
    lead: "This page follows information from creation to removal. Retention rules and deletion procedures are not yet approved policy.",
    sections: [
      { kind: "steps", heading: "How a record develops", items: [
        ["Created", "A customer's details and chosen time form a booking with a unique reference."],
        ["Updated", "Status moves through states such as confirmed, rescheduled, completed or refunded."],
        ["Preserved", "The original price and payment details remain even if the consultant later changes prices."],
        ["Reported", "Permitted roles include it in filtered reports."],
        ["Retired", "Soft deletion is used where appropriate, marking records instead of erasing them at once."],
      ] },
      { kind: "table", heading: "Statuses a record can pass through", columns: ["Stage", "Statuses"], rows: [
        ["Before payment", "Draft, Slot Held, Payment Pending"],
        ["Active", "Confirmed, Rescheduled"],
        ["Finished", "Completed, No Show, Cancelled"],
        ["Money returning", "Refund Pending, Partially Refunded, Refunded"],
        ["Never confirmed", "Payment Failed, Expired"],
      ] },
      { kind: "cards", heading: "Exports", items: [
        ["Formats", "CSV, Excel and PDF are planned for reports."],
        ["Date filters", "Presets from today to previous month, plus a custom range."],
        ["Limits", "An export is to respect the same role and company permissions as the dashboard."],
        ["After download", "The file is outside the platform's controls, so store and delete it carefully."],
      ] },
      { kind: "prose", heading: "Hiding is not deleting", paragraphs: [
        "Setting a profile to hidden disables its booking page. It does not remove the profile or its past bookings.",
        "Payment and invoice records may need to be kept for accounting reasons even when a person asks for deletion. [Placeholder: retention schedule and deletion request process.]",
      ] },
      { kind: "prose", heading: "Where records meet outside services", paragraphs: [
        "A booking also leaves traces elsewhere: a calendar event, a meeting at Google or Zoom, a transaction at the payment gateway and messages in inboxes.",
        "Removing something inside BookACall would not necessarily remove those copies. Each provider applies its own retention, which you would need to check with that provider directly.",
      ] },
      { kind: "prose", heading: "A hypothetical deletion request", paragraphs: [
        "A past customer writes asking a company to remove everything about them. Before replying, the administrator would need to find their bookings, check for refunds still in progress, identify records that accounting rules may require, and list the calendar entries, emails and downloaded reports that hold copies. The honest answer may be that some items are removed and others kept for a stated reason.",
      ] },
      { kind: "prose", heading: "Keeping exports tidy", paragraphs: [
        "Name each file with its date range, store it where only the intended people can open it, and avoid keeping several near-identical copies. A fresh report is usually safer than an old spreadsheet passed around by email.",
      ] },
      { kind: "list", heading: "A housekeeping plan for companies",intro: "Decisions worth writing down before data accumulates.", items: ["Who may download reports", "Where exported files are stored and when they are deleted", "How a customer's request about their data is passed on", "What happens to bookings when a consultant leaves", "Which records your accountant needs and for how long"] },
    ],
    faqs: [
      ["Can I delete my data myself?", "A self-service deletion feature has not been specified."],
      ["Can a company take its data with it if it leaves?", "Report exports are planned. A full offboarding export is not defined. [Placeholder: offboarding terms.]"],
      ["Can a past booking be edited?", "Status can change, and the original price and payment information are to be retained. Which other fields remain editable is not defined."],
      ["Are abandoned checkouts kept?", "Held slots are designed to release after a timeout, and an Expired status exists. How long such records are retained is undecided."],
      ["Who decides how long records are kept?", "That has not been settled between the platform, companies and consultants. Treat it as a question to resolve in written terms."],
    ],
    related: ["/trust-and-support/privacy-overview", "/trust-and-support/data-protection", "/business/company-booking-reports"],
  },
  "/trust-and-support/customer-support": {
    title: "Customer Support", heading: "Knowing who to ask",
    description: "Where BookACall questions should go: the consultant, your company administrator or platform support. Contacts to follow.",
    lead: "Support channels are not open yet. This page sorts out who should handle which question once bookings begin. [Placeholder: support email and hours.]",
    sections: [
      { kind: "table", heading: "Route the question", columns: ["Your question is about", "Start with"], rows: [
        ["The advice, agenda or preparation", "The consultant"],
        ["Moving or cancelling a call", "Your secure booking link and the consultant's policy"],
        ["Team access or company settings", "Your company administrator"],
        ["A charge with no booking, or a missing refund", "Platform support, with payment details"],
        ["A suspected security problem", "[Placeholder: security contact]"],
      ] },
      { kind: "list", heading: "What to include", intro: "A complete first message saves a round of follow-ups.", items: ["The booking reference", "The consultant's name and the booking time with your timezone", "What you expected and what happened", "A screenshot with private details covered", "The gateway transaction ID for payment questions"] },
      { kind: "prose", heading: "A hypothetical first message", paragraphs: [
        "\"I paid for a 30 minute call on Tuesday at 4 pm Dubai time. My bank shows the charge, but I have no confirmation email. I have not tried paying again.\"",
        "A note like this states the time, the zone, the evidence and what has already been tried, which lets whoever reads it look in the right place at once.",
      ] },
      { kind: "cards", heading: "Urgency: how to judge it", items: [
        ["Call is within the hour", "Contact the consultant directly if you have a way to, since support timing is unknown."],
        ["Money taken, no booking", "Gather the transaction reference and do not pay a second time while it is unresolved."],
        ["Link seen by strangers", "Tell the consultant before the call so access can be controlled."],
        ["General question", "Check the help center and FAQs first."],
      ] },
      { kind: "prose", heading: "What never to send", paragraphs: [
        "Do not send passwords, full card numbers, CVV codes or one-time codes. Support should not need them to find a booking.",
        "Treat any message that asks for these in the name of support as suspicious.",
      ] },
      { kind: "steps", heading: "Following up without starting over", items: [
        ["Keep one thread", "Reply to your earlier message so the history stays together."],
        ["Add only what is new", "A fresh charge, a received email or a changed time."],
        ["Record promises", "Note who said they would do what."],
        ["Escalate with the facts", "Give the next person the same reference and a short timeline."],
      ] },
      { kind: "prose", heading: "Disputes and refunds", paragraphs: [
        "Refund and cancellation terms are configurable, so the policy shown with your booking matters. The Platform Super Admin role includes managing disputes and refund requests.",
        "Cancellation and refund are tracked separately. After cancelling, check whether a refund has actually been recorded instead of assuming it follows. [Placeholder: response targets and escalation path.] No response time is promised.",
      ] },
    ],
    faqs: [
      ["Is there phone or live chat support?", "Neither has been specified or announced."],
      ["Can I ask a question about the product today?", "See the contact page for what is currently published."],
      ["Who helps if the consultant does not attend?", "Start with the consultant and the policy shown at booking, then platform support once a route is published. A No Show status exists, but who may apply it is not defined."],
      ["Will support be offered in languages other than English?", "[Placeholder: support languages.] Multiple languages are noted only as future work for notifications."],
      ["Can someone else raise a problem on my behalf?", "No rule is published. Expect to be asked to show that the booking is yours before details are discussed."],
      ["Should I contact my bank about a missing booking?", "Check your inbox and ask the consultant or support first if you can. Your bank's own deadlines for disputes still apply, so do not wait indefinitely."],
    ],
    related: ["/marketing/contact-us", "/trust-and-support/help-center", "/trust-and-support/troubleshooting"],
  },
  "/trust-and-support/help-center": {
    title: "Help Center", heading: "Find help by what you are trying to do",
    description: "A starting point for BookACall help, organised by customer, consultant and company administrator tasks.",
    lead: "Full help articles and a user guide have not been written yet. Until then, these pointers lead to the most relevant pages.",
    sections: [
      { kind: "cards", heading: "I am booking a consultation", items: [
        ["Understand the steps", "Choose a service, duration, currency and time, add your details, then pay."],
        ["Check the time", "Slots are designed to appear in your own timezone."],
        ["Keep your link", "The secure link in your confirmation is how you return to the booking."],
      ] },
      { kind: "cards", heading: "I offer consultations", items: [
        ["Prepare your profile", "Have a photograph, short biography, expertise and languages ready."],
        ["Decide your services", "Name each one and set a price for every duration you enable."],
        ["Set your boundaries", "Working hours, breaks, buffers, notice period and daily limits."],
      ] },
      { kind: "cards", heading: "I manage a company", items: [
        ["Plan invitations", "List colleagues, their roles and departments."],
        ["Settle payment setup", "Confirm which merchant account collects consultation revenue."],
        ["Agree visibility", "Decide who appears publicly and who is available by link only."],
      ] },
      { kind: "table", heading: "Task finder", columns: ["I want to", "Read about"], rows: [
        ["Move a booked call", "Rescheduling and the consultant's policy"],
        ["Understand why a time is missing", "Troubleshooting and availability rules"],
        ["Know who sees my details", "Privacy and calendar data security"],
        ["Protect my sign-in", "Account security and multi-factor authentication"],
        ["Connect another system", "API and webhook documentation"],
      ] },
      { kind: "prose", heading: "When something has gone wrong", paragraphs: [
        "Start with the troubleshooting page if a slot, confirmation or meeting link is not behaving as expected. Move to customer support when money is involved or a booking record looks wrong. For questions about who can see information, the privacy and calendar data pages are the better place.",
        "None of these pages can look up a particular booking. Keep your own reference and confirmation message to hand.",
      ] },
      { kind: "steps", heading: "Getting more from a help page", items: [
        ["Name your role", "Customer, consultant and administrator answers differ."],
        ["Note whether it is designed or live", "Everything here currently describes intended behaviour."],
        ["Look for placeholders", "They mark facts that have not been decided."],
        ["Write down what is missing", "Unanswered questions are worth raising before you depend on a feature."],
      ] },
      { kind: "list", heading: "Words you will meet in help pages", intro: "Plain meanings for terms that recur.", items: ["Slot hold: a time reserved briefly while you pay", "Webhook: a message one system sends another when something happens", "Buffer: a gap kept between consultations", "Notice period: how far ahead a booking must be made", "Unlisted: reachable only through the direct link", "Secure booking link: your way back to a booking without an account"] },
      { kind: "prose", heading: "A hypothetical search for help", paragraphs: [
        "A consultant sees no times offered next week. The route is troubleshooting first, then the availability rules, and only then a support request, with a note of which settings were already checked.",
      ] },
      { kind: "prose", heading: "Planned help material", paragraphs: [
        "Required project deliverables include a user guide, along with API and webhook documentation for developers. [Placeholder: help article index and search.]",
      ] },
    ],
    faqs: [
      ["Can I search help articles?", "Not yet. There is no article library or search at this stage."],
      ["Where do developers look?", "Start with the API documentation page, which describes the intended coverage."],
      ["Are there video tutorials?", "None have been produced or announced."],
      ["Will help be available inside the dashboard?", "In-product help is not described in the specification."],
      ["Where should a company administrator begin?", "With the company setup pages, then roles and payment security, since those decisions affect everyone invited later."],
      ["What if no page answers my question?", "Treat it as open and note it down. A published contact route is what will be needed to put it to someone."],
    ],
    related: ["/trust-and-support/faqs", "/trust-and-support/customer-support", "/marketing/how-bookacall-works"],
  },
  "/trust-and-support/faqs": {
    title: "Frequently Asked Questions", heading: "Short answers to common questions",
    description: "Answers about booking, payments, calendars, privacy and availability of BookACall while it is in development.",
    lead: "These answers describe the planned product. Anything undecided is marked as such.",
    sections: [
      { kind: "table", heading: "About booking", columns: ["Question", "Answer"], rows: [
        ["Which durations are offered?", "15, 30 and 60 minutes, each of which a consultant can enable or disable"],
        ["When is my booking confirmed?", "After the backend has verified your payment"],
        ["Can two people get the same slot?", "The design holds slots and blocks overlapping confirmed bookings"],
        ["Can I reschedule?", "According to the consultant's policy, with availability checked again"],
        ["Which timezone will I see?", "Your own, while the consultant sets hours in theirs"],
      ] },
      { kind: "table", heading: "About money", columns: ["Question", "Answer"], rows: [
        ["Which currencies?", "INR, AED and USD initially, where the payment setup is eligible"],
        ["Are prices converted for me?", "Not unless the consultant explicitly enables conversion"],
        ["Which payment methods?", "These depend on the gateway eventually chosen"],
        ["Will I get a receipt?", "Downloadable invoices and receipts are part of the design"],
        ["What does it cost to use?", "[Placeholder: plans, fees and commission]"],
      ] },
      { kind: "table", heading: "For consultants and companies", columns: ["Question", "Answer"], rows: [
        ["Who sets the price?", "Each service and duration is priced separately in the design"],
        ["Which meeting tools?", "Google Meet, Zoom or a manual link"],
        ["Which calendars?", "Google Calendar and Microsoft Outlook initially, with Zoom calendar use where applicable"],
        ["Can one person serve two companies?", "Yes, through memberships on a single account"],
        ["Can a company approve profiles?", "Yes, where approval is enabled"],
      ] },
      { kind: "table", heading: "When plans change", columns: ["Question", "Answer"], rows: [
        ["Can I cancel?", "The consultant's cancellation policy governs it"],
        ["Is a refund automatic?", "Not assumed; refunds are tracked separately from cancellation"],
        ["What if the meeting link is not created?", "A paid booking stays confirmed while creation is retried"],
        ["Can I leave feedback?", "Ratings and feedback are part of the customer design"],
      ] },
      { kind: "prose", heading: "About accounts and privacy", paragraphs: [
        "Customers will not need an account to book; a secure link is designed to give access to the booking. Consultants and company administrators will sign in.",
        "A consultant profile can be public, unlisted or hidden. Private calendar event details are not to be shown to customers, and card numbers are not to be stored by the platform. These are design requirements that have not been audited.",
      ] },
      { kind: "prose", heading: "About the product itself", paragraphs: [
        "BookACall is being built as a paid consultation booking service for multiple companies and independent consultants. It is not open for accounts or bookings.",
        "Packages, group sessions, subscriptions and AI assistance are future roadmap ideas rather than first-release features.",
      ] },
      { kind: "list", heading: "Where to read further", intro: "Pick the page that matches the follow-up question.", items: ["Pricing questions for anything about cost", "Troubleshooting for slots, payments and links that misbehave", "Privacy overview for who can see information", "How it works for the booking journey from start to end"] },
    ],
    faqs: [
      ["Do I need to install anything to book?", "The design is a responsive website, so a browser should be enough. Your meeting tool may have its own requirements."],
      ["Is there a launch date?", "No date has been announced."],
      ["Will I be reminded about my call?", "Reminders at 24 hours, 1 hour and 15 minutes are planned for customers, by email and optionally WhatsApp."],
      ["Is Microsoft Teams supported?", "No. It is not part of the specification and is not planned support."],
      ["Can I book several sessions at once?", "Multi-session packages are a roadmap idea. The first release is designed around booking individual consultations."],
      ["Can I add a booking button to my email signature?", "A SigChanger.com signature button that opens your booking page is a planned integration."],
    ],
    notice: "BookACall is in development. Microsoft Teams is not planned support; packages, group sessions, subscriptions and AI assistance are roadmap ideas.",
    related: ["/pricing/frequently-asked-pricing-questions", "/trust-and-support/help-center", "/marketing/features-overview"],
  },
  "/trust-and-support/troubleshooting": {
    title: "Troubleshooting", heading: "When something does not look right",
    description: "Likely booking, payment, meeting and calendar problems in BookACall, how the design handles them and what to try.",
    lead: "The product is not live, so these are anticipated problems taken from its planned test cases, with sensible first steps.",
    sections: [
      { kind: "table", heading: "Symptoms and first checks", columns: ["What you notice", "Likely cause", "Try"], rows: [
        ["Paid, but not shown as confirmed", "Payment notification delayed", "Wait, check email, and do not pay again before asking"],
        ["Paid, but no meeting link", "Meeting generation pending", "The booking should remain valid while retries run"],
        ["A chosen time vanished", "Hold expired or availability changed", "Pick another slot"],
        ["Times look wrong", "Different timezone or daylight saving change", "Check the timezone shown with the slot"],
        ["Consultant has no slots", "Limits, notice period, holidays or hidden profile", "Try later dates or contact them"],
      ] },
      { kind: "steps", heading: "For consultants: slots are not appearing", items: [
        ["Check visibility", "A hidden profile has its booking page disabled."],
        ["Check the service", "Make sure it and the duration are enabled and priced."],
        ["Check availability rules", "Look at working days, unavailable dates, buffers and maximums."],
        ["Check the calendar", "An all-day busy event or a lost connection can change what is offered."],
      ] },
      { kind: "prose", heading: "Checkout refreshed or closed", paragraphs: [
        "Refreshing checkout is a planned test case, and duplicate payments are to be prevented. If in doubt, check your bank or payment app and your inbox before starting again.",
        "A page that says success is not the proof. Confirmation depends on the backend verifying the payment, so look for the confirmation message and booking details.",
      ] },
      { kind: "cards", heading: "Timezone puzzles", intro: "Hypothetical cases that look like errors but may not be.", items: [
        ["The day changed", "A late evening slot for the consultant can fall on the next date for a customer further east."],
        ["The hour shifted", "One country moved its clocks and the other did not."],
        ["Travelling", "A device set to the previous city may show times in that zone."],
      ] },
      { kind: "list", heading: "Information worth noting down", intro: "Details fade quickly, and a precise note is much easier to investigate.", items: ["Booking reference, if you have one", "Date and time you tried, with your timezone", "Browser and device", "Exact wording of any message", "Payment transaction reference, without card details"] },
      { kind: "steps", heading: "Reminders or emails going missing", items: [
        ["Search the whole mailbox", "Include spam, promotions and quarantine folders."],
        ["Check the address on the booking", "One wrong letter is enough."],
        ["Ask about work filters", "A company mail system may hold outside messages."],
        ["Set your own reminder", "Do not let a call depend on a single message."],
      ] },
      { kind: "prose", heading: "When to stop trying and ask", paragraphs: [
        "Repeating an action that involves money is rarely helpful. Once a charge appears without a matching confirmation, or a call is close and no link has arrived, contact the consultant or support with your notes. [Placeholder: support contact.]",
      ] },
    ],
    faqs: [
      ["No confirmation email arrived. What now?", "Check spam folders and confirm the address you entered, then contact the consultant with your booking time."],
      ["My payment failed. Is the slot still mine?", "Not necessarily. The temporary hold releases after the payment timeout."],
      ["The meeting link does not open. What should I try?", "Copy it from the latest message, try another browser or the meeting app, and tell the consultant if it still fails."],
      ["A consultant changed hours after I picked a time. Why was it refused?", "Availability is to be revalidated before confirmation, so a slot that is no longer valid should not be confirmed."],
      ["Should I clear my browser data first?", "Not before noting what you saw and saving any reference. Then trying another browser is a gentler test."],
    ],
    related: ["/trust-and-support/customer-support", "/payments/payment-failure-management", "/scheduling/temporary-slot-locking"],
  },
  "/trust-and-support/system-status": {
    title: "System Status", heading: "No live status data yet",
    description: "BookACall has no live service or status feed yet. Learn what a future status page would need to report.",
    lead: "There is nothing to report: the service is not running and this page is not connected to any monitoring. Do not read it as a sign that anything is up or down.",
    notice: "This page shows no live status data, uptime figures or incident history.",
    sections: [
      { kind: "table", heading: "Components a status view could cover", columns: ["Component", "Current data"], rows: [
        ["Public booking pages", "None available"],
        ["Checkout and payment notifications", "None available"],
        ["Calendar synchronisation", "None available"],
        ["Meeting creation", "None available"],
        ["Email and other notifications", "None available"],
        ["Dashboards and API", "None available"],
      ] },
      { kind: "cards", heading: "What a failure in each area could feel like", intro: "Hypothetical effects, to help describe a problem later.", items: [
        ["Booking pages", "A profile link does not load or shows no services."],
        ["Payment notifications", "Money leaves an account while the booking is still unconfirmed."],
        ["Calendar sync", "A time you are busy is offered, or a free time is missing."],
        ["Meeting creation", "A confirmed booking waits for its link."],
        ["Notifications", "A booking exists but the reminder or confirmation does not arrive."],
      ] },
      { kind: "prose", heading: "What is planned behind the scenes", paragraphs: [
        "Centralised logging, error monitoring and performance monitoring are listed deployment requirements. Internal monitoring does not by itself create a public status page.",
        "[Placeholder: public status feed, incident communication method and any uptime commitment.]",
      ] },
      { kind: "list", heading: "Outages can start elsewhere", intro: "Parts of a booking depend on other companies' services.", items: ["The payment gateway", "Google Calendar and Google Meet", "Zoom", "Microsoft Outlook calendars", "Email and messaging providers"] },
      { kind: "steps", heading: "Narrowing down a future problem", items: [
        ["Reproduce once", "Try again later or on another network, without repeating any payment."],
        ["Identify the stage", "Page, payment, calendar, meeting or message."],
        ["Check the provider", "Its own status information may show a wider fault."],
        ["Report with times", "Include your timezone so events can be matched to logs."],
      ] },
      { kind: "table", heading: "Status words and what they should mean", intro: "Suggested definitions, so a future page cannot be vague.", columns: ["Label", "A fair meaning"], rows: [
        ["Operating", "Checked recently and behaving as expected"],
        ["Degraded", "Working, but slower or with some failures"],
        ["Unavailable", "The function cannot currently be used"],
        ["Unknown", "No trustworthy measurement exists"],
      ] },
      { kind: "prose", heading: "Why silence is not good news", paragraphs: [
        "An empty incident list on a page with no monitoring says nothing about reliability. Under the definitions above, each component listed here would be Unknown. Teams weighing the product should ask how availability will be measured, who declares an incident and where affected people will be told.",
      ] },
      { kind: "prose", heading: "What a useful incident notice would say", paragraphs: [
        "A good notice names the affected component, when the problem started, what customers or consultants may experience, what to do meanwhile and when the next update will come.",
        "We offer this as an expectation to design toward. No notice format, update schedule or publishing channel has been agreed, and there is no incident history to show. Treat any claim of live status from elsewhere with caution until an official channel is named.",
      ] },
    ],
    faqs: [
      ["Is BookACall down right now?", "It has not launched, so there is no running service to be down."],
      ["Can I subscribe to incident alerts?", "No subscription option exists."],
      ["Will there be an uptime guarantee?", "No uptime figure or service level has been stated."],
      ["What happens to a paid booking if meeting creation is unavailable?", "It is designed to stay confirmed with the meeting marked pending, with automatic retries and an administrator alert if unresolved."],
      ["Will planned maintenance be announced?", "No maintenance policy or notice period has been published. [Placeholder: maintenance communication.]"],
      ["Does this page refresh automatically?", "No. It is ordinary written content with nothing measuring the service behind it."],
    ],
    related: ["/trust-and-support/troubleshooting", "/trust-and-support/customer-support", "/integrations/integrations-overview"],
  },
};

export default pages;
