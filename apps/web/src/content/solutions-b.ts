import type { PageContent } from "./types.ts";

// Solutions, routes 81-100. Source: Consultation Booking Platform SRS v1.0. Examples are illustrative.
const pages: Record<string, PageContent> = {
  "/solutions/bookacall-for-executive-coaches": {
    title: "BookACall for Executive Coaches", heading: "Discreet scheduling for senior coaching clients",
    description: "For executive coaches: private links, confidential intake, assistant-driven calendars and sponsor-paid arrangements.",
    lead: "Senior clients value discretion and have diaries that change without warning. Both should shape how you set up booking.",
    sections: [
      { kind: "cards", heading: "Discretion by design", items: [
        ["Unlisted profile", "Share your link only with engaged clients and referrals."],
        ["Minimal intake", "Ask for a theme, not names of colleagues or details of live disputes."],
        ["Private diary", "Calendar conflict checks do not show your event contents to anyone booking."],
        ["Chosen meeting tool", "Use the provider or manual link the client’s organisation accepts."],
      ] },
      { kind: "prose", heading: "Who pays and who attends", paragraphs: [
        "Often an employer sponsors the coaching while one person attends. The booking flow is built around a customer paying at checkout, so sponsored programmes billed on invoice terms may need to stay outside the platform. Settle this before sharing the link with a sponsor’s executive.",
        "If a sponsor expects progress reports, agree with the client what may be shared. The platform does not decide that for you.",
      ] },
      { kind: "steps", heading: "When the client’s week collapses", items: [
        ["Publish a notice rule", "State how late a session can be moved without losing the fee."],
        ["Let them reschedule", "The secure booking link supports changes that your policy permits."],
        ["Revalidate the new time", "The platform checks availability again before moving a session."],
        ["Handle money separately", "Any refund is recorded apart from the cancellation itself."],
      ] },
      { kind: "list", heading: "Session mix", intro: "A restrained menu suits this audience.", items: [
        "A 60-minute coaching session as the main offer.",
        "A 30-minute pre-event conversation before a board presentation or difficult announcement.",
        "No 15-minute option unless you have a real use for it, such as an agreed check-in with an existing client.",
      ] },
      { kind: "table", heading: "A hypothetical engagement, session by session", intro: "A newly appointed director books each meeting separately over a quarter.", columns: ["Point in time", "Session", "What you arrange"], rows: [
        ["First contact", "60 minutes", "Agree scope, confidentiality terms and the notice rule on your own paperwork"],
        ["Before a board meeting", "30 minutes", "Keep a short-notice window the client can see"],
        ["After a reorganisation", "60 minutes", "Add a generous buffer either side"],
        ["Quarter end", "60 minutes", "Review what changed and decide whether to continue"],
      ] },
      { kind: "prose", heading: "What a sponsor and an assistant should not learn", paragraphs: [
        "Calendar entries and booking notices travel further than people expect. A neutral service name such as “working session” reveals less than one that mentions performance or conflict, and a client may prefer to use a personal email address if their employer permits it. Tell them that the topic and description they enter are stored with the booking, so those fields should stay general.",
        "Company administrators can see bookings within their own company. If you coach under a firm’s account, tell clients that before they type anything.",
      ] },
      { kind: "list", heading: "Agree these before the first paid session", intro: "Settle them in your coaching agreement, which sits outside the booking.", items: [
        "Who may book, reschedule or cancel on the client’s behalf.",
        "What happens to the fee when a board matter forces a late change.",
        "Which meeting tool is acceptable on the client’s work devices.",
        "How you would handle a request from the sponsor for details of a session.",
        "How either of you ends the arrangement, and what happens to sessions already booked.",
      ] },
    ],
    faqs: [
      ["Where do the meeting links go?", "Confirmation and meeting details are sent to both parties using the contact details supplied with the booking."],
      ["Can I offer an introductory conversation at a lower price?", "Yes. Make it a separate service or duration with its own price, and say what it does not include."],
      ["Can I sell a six-month programme as one purchase?", "Packages and subscriptions are on the roadmap only. Until then sessions are booked one by one, or the programme is contracted separately."],
      ["Can a client’s assistant make the booking?", "Whoever books enters contact details, so tell assistants whose email should receive the meeting link."],
    ],
    related: ["/solutions/bookacall-for-leadership-coaches", "/solutions/bookacall-for-coaches", "/features/rescheduling-management"],
    notice: "Multi-session packages, recurring bookings and subscriptions are roadmap features.",
  },
  "/solutions/bookacall-for-financial-advisors": {
    title: "BookACall for Financial Advisors", heading: "Booking mechanics for regulated financial conversations",
    description: "How financial advisors can schedule paid consultations, with careful intake and their regulatory duties kept in view.",
    lead: "BookACall is designed to handle time, payment and meeting links. Whether you may advise, and how, depends on your licence and the rules where you and your client are.",
    sections: [
      { kind: "list", heading: "Check before you publish anything", intro: "These obligations are yours, and the platform does not verify them.", items: [
        "Whether charging for a consultation is permitted under your registration or your firm’s rules.",
        "Which disclosures a client must receive before the meeting, and how you deliver them.",
        "Whether you may serve a client who lives in another country.",
        "What records of the conversation you must keep, and for how long.",
      ] },
      { kind: "prose", heading: "Intake with restraint", paragraphs: [
        "Ask what the client wants to discuss in broad terms, such as retirement planning questions or understanding a statement. Do not request account numbers, identity documents or balances in a booking form. Collect anything sensitive through the secure process your practice already requires.",
      ] },
      { kind: "table", heading: "Example service labels", intro: "Wording that describes a meeting without implying returns.", columns: ["Label", "Length"], rows: [
        ["Introductory discussion", "15 min"],
        ["Question and answer session", "30 min"],
        ["Planning review meeting", "60 min"],
      ] },
      { kind: "cards", heading: "Operational details", items: [
        ["Notice period", "Allow time to run any client checks you need before meeting."],
        ["Cancellation", "If a check fails, you need a policy that covers returning the fee."],
        ["Description text", "State that booking does not by itself create an advisory relationship, if your counsel agrees that is accurate."],
      ] },
      { kind: "prose", heading: "Availability and pricing habits", paragraphs: [
        "Filing deadlines and year-end periods bring predictable pressure, so block preparation time before they arrive. Keep a weekly maximum that leaves room for follow-up paperwork. If your rules govern how fees are described or whether discounts may be offered, check them before using promotional pricing on any service.",
      ] },
      { kind: "steps", heading: "A hypothetical introductory booking", intro: "A prospective client books 15 minutes about “planning ahead”.", items: [
        ["Booking is confirmed", "Payment has been verified and the meeting link is sent, but no advice relationship should be assumed from that."],
        ["Run your pre-checks", "Use your own process to see whether you may deal with this person and where they live."],
        ["Open with disclosures", "Cover what your rules require before the conversation turns to their situation."],
        ["Stay at the agreed level", "Explain how your service works and what a fuller review would need."],
        ["Record it your way", "File whatever your practice must keep; the booking history alone may not satisfy it."],
      ] },
      { kind: "table", heading: "Platform record or practice record?", intro: "Keep the two apart in your own procedures.", columns: ["Item", "Where it sits"], rows: [
        ["Date, time and booking reference", "Booking record"],
        ["Amount paid and refund status", "Payment record"],
        ["Suitability information", "Your regulated systems"],
        ["Advice given and rationale", "Your file notes"],
        ["Signed terms and consents", "Your document process"],
      ] },
      { kind: "prose", heading: "Visibility and marketing rules", paragraphs: [
        "A public profile with prices and a biography may count as advertising under the rules that govern you. Check this before choosing public visibility. Client feedback deserves particular care, since some regimes restrict testimonials; confirm what can be displayed and whether you may collect it at all.",
        "If in doubt, keep the profile unlisted and share the link only with people you are already permitted to approach, until your compliance reviewer has seen the page as a client would.",
      ] },
    ],
    faqs: [
      ["Can my firm review profiles before publication?", "Where profile approval is enabled, a company administrator can approve or reject consultant profiles."],
      ["What if a client pays but I cannot lawfully advise them?", "Cancel under your published policy and arrange the refund. The wording on your page should warn that this can happen."],
      ["Is BookACall certified for financial services compliance?", "No certification is claimed. Have your compliance function assess it before use."],
      ["Does the profile verify my qualifications?", "No. Experience is self-declared, so keep every credential you list accurate and current."],
    ],
    related: ["/solutions/bookacall-for-investment-discussions", "/solutions/bookacall-for-advisors", "/trust-and-support/compliance-overview"],
  },
  "/solutions/bookacall-for-management-consultants": {
    title: "BookACall for Management Consultants", heading: "Expert hours that sit beside long engagements",
    description: "For management consultants: short operating-model calls, travel-heavy availability, firm policy and client conflicts.",
    lead: "Engagement work fills weeks at a time. Bookable sessions suit the gaps, as long as travel and conflict rules are built in.",
    sections: [
      { kind: "cards", heading: "Bounded questions that fit a call", items: [
        ["Operating model sounding", "An hour testing an organisation design before it goes to leadership."],
        ["Process bottleneck", "Thirty minutes on one handover that keeps failing."],
        ["Steering pack rehearsal", "A frank run-through of the argument, without reviewing confidential files unless agreed."],
      ] },
      { kind: "prose", heading: "Travel and timezones", paragraphs: [
        "On client sites your hours shift from week to week. Keep a synced calendar accurate, use unavailable dates for travel days and check the timezone on your profile before relying on published slots abroad. Availability is defined in your local timezone, so a relocation needs a deliberate update.",
      ] },
      { kind: "steps", heading: "Screening a new booking", items: [
        ["Read the organisation and topic", "Make the company name a questionnaire item."],
        ["Check independence rules", "Your firm may bar advice to audit clients or competitors."],
        ["Decide quickly", "If you cannot proceed, cancel under your stated policy and see to the refund."],
        ["Keep a note", "Record why, in your firm’s own system."],
      ] },
      { kind: "list", heading: "If your firm runs it", intro: "A company setup changes who controls what.", items: [
        "Administrators invite consultants and set permissions.",
        "Fees can be collected through the company’s configured account.",
        "Reports show bookings by consultant for the firm only.",
      ] },
      { kind: "table", heading: "Session length by purpose", columns: ["Purpose", "Length"], rows: [
        ["Deciding whether a problem needs outside help", "15 minutes"],
        ["Testing one recommendation before presenting it", "30 minutes"],
        ["Working through a restructuring question", "60 minutes, with a buffer on both sides"],
      ] },
      { kind: "prose", heading: "A hypothetical organisation design call", paragraphs: [
        "A division head books an hour to test a plan that merges two teams. Their questionnaire names the organisation, the aim and the date the plan goes to leadership. You clear it against your independence rules first, then spend the notice period listing what usually goes wrong when roles are combined.",
        "In the session you ask who loses a decision right and how work will flow during the change. You offer risks and questions, and you are explicit that a recommendation on the design itself would need the data an engagement would gather.",
      ] },
      { kind: "table", heading: "Call or engagement?", intro: "A simple line to draw in your service description.", columns: ["Request", "Belongs in"], rows: [
        ["A view on an approach already drafted", "A booked session"],
        ["Interviews across several departments", "An engagement"],
        ["Benchmarking against other firms", "An engagement, subject to what you may lawfully share"],
        ["How to frame a question to leadership", "A booked session"],
      ] },
      { kind: "list", heading: "Service description checklist", intro: "A clear page screens requests before they reach you.", items: [
        "The kinds of organisational or operating question you take.",
        "Sectors or clients your independence rules exclude.",
        "That no confidential files are reviewed without prior written agreement.",
        "That a conversation is not a deliverable or a formal recommendation.",
        "When the fee is returned if you cannot proceed.",
      ] },
    ],
    faqs: [
      ["Can I keep my link off the public web?", "Yes. Unlisted visibility limits booking to people who hold the direct link, which many firms may prefer."],
      ["What happens to booked calls if I am sent on site?", "Reschedule or cancel them under your stated policy. A new time is checked against your availability before it is accepted."],
      ["Can juniors and partners charge differently?", "Yes. Each consultant’s service and duration carries its own price."],
      ["Can we attach a statement of work to a booking?", "No such feature is described. Contracts for engagements stay in your normal process."],
    ],
    related: ["/solutions/bookacall-for-consultants", "/solutions/bookacall-for-business-strategists", "/business/consultant-performance-analytics"],
  },
  "/solutions/bookacall-for-product-consultants": {
    title: "BookACall for Product Consultants", heading: "Roadmap reviews and discovery coaching by the session",
    description: "BookACall for product consultants: roadmap and discovery sessions, product context intake and sprint-aware slots.",
    lead: "Product teams tend to ask for outside views at a decision point. Make that decision point visible when they book.",
    sections: [
      { kind: "table", heading: "Services by product moment", columns: ["Moment", "Session", "Length"], rows: [
        ["Before building", "Discovery plan critique", "30 min"],
        ["Planning a quarter", "Roadmap trade-off review", "60 min"],
        ["After a flat launch", "What did we learn?", "60 min"],
        ["Stuck on one metric", "Focused check", "15 min"],
      ] },
      { kind: "list", heading: "Product context to request", intro: "Short answers are enough:", items: [
        "Who the user is and what job the product does for them.",
        "Stage: idea, first users or established.",
        "The trade-off the team is arguing about.",
        "Evidence gathered so far, described and not attached.",
      ] },
      { kind: "prose", heading: "Cadence", paragraphs: [
        "Teams plan in cycles, so requests may bunch at planning time. Open more windows around the weeks you know are busy and close them when you are heads-down. A maximum weekly count keeps a rush from degrading your preparation.",
        "A repeat client will want continuity. Their earlier bookings appear in your consultation history; your substantive notes belong wherever you keep client material.",
      ] },
      { kind: "cards", heading: "Common traps", items: [
        ["Becoming the product manager", "An hour gives a view; it does not take over prioritisation."],
        ["Unseen constraints", "Ask what engineering capacity exists before recommending a plan."],
        ["Confidential roadmaps", "Say whether you will sign the client’s agreement, handled outside the booking."],
      ] },
      { kind: "steps", heading: "Running the roadmap hour", items: [
        ["Restate the bet", "Have the team say what they expect each major item to change."],
        ["Question the order", "Ask what would be learned sooner if two items swapped places."],
        ["Leave a test", "Finish with one cheap way to check the riskiest assumption."],
      ] },
      { kind: "prose", heading: "A hypothetical flat-launch review", paragraphs: [
        "A two-person team released a scheduling feature that few people use. Their intake says what they expected, what they saw and what they have already ruled out. Before the call you try the public product if there is one, and write three explanations: people did not find it, did not understand it or did not need it.",
        "The hour is spent asking what evidence would separate those three. The team leaves with a way to find out rather than your opinion about which is true.",
      ] },
      { kind: "list", heading: "Signs a request needs more than a session", intro: "Say so early, so the client can plan properly.", items: [
        "They want user interviews carried out for them.",
        "The decision requires reviewing weeks of research material.",
        "Several stakeholders need to be brought into agreement.",
        "They expect a written roadmap as the deliverable.",
      ] },
      { kind: "cards", heading: "Settings worth choosing carefully", items: [
        ["Notice", "Two or three days lets you try the product before you talk about it."],
        ["Buffer after", "Write down the riskiest assumption while you still remember the discussion."],
        ["Unlisted option", "Useful if you only advise teams referred by an accelerator or former colleague."],
        ["Policy", "Say what happens when a team’s planning meeting moves and they need a new time."],
      ] },
    ],
    faqs: [
      ["Should I ask for analytics access?", "Not through a booking form. If numbers are needed, ask the client to describe them or show them on screen under their own rules."],
      ["Can I offer a shorter option for early founders?", "Yes. A 30-minute duration with its own price can narrow the scope to a single assumption."],
      ["Can a whole product trio join?", "Group sessions with separate payments are a roadmap item. State in your description whether extra attendees are welcome on a single booking."],
      ["Can I offer a recurring fortnightly review?", "Not as a recurring booking at first; the client books each occasion."],
    ],
    related: ["/solutions/bookacall-for-design-consultants", "/solutions/bookacall-for-software-developers", "/features/booking-analytics"],
  },
  "/solutions/bookacall-for-design-consultants": {
    title: "BookACall for Design Consultants", heading: "Critique sessions where the work is seen first",
    description: "For design consultants: portfolio, UX and brand critiques, file-link intake, screen-share setup and scope limits.",
    lead: "A critique is far better when you have looked at the work calmly beforehand. Build that expectation into booking.",
    sections: [
      { kind: "cards", heading: "Critique formats", items: [
        ["Screen walkthrough", "Thirty minutes on one user flow and where people may stumble."],
        ["Brand direction", "Sixty minutes comparing routes before money goes into production."],
        ["Portfolio feedback", "A 30-minute review for early-career designers."],
      ] },
      { kind: "steps", heading: "Getting the work in advance", items: [
        ["Ask for a view link", "Include a question for a prototype or file address."],
        ["Remind about permissions", "The customer must grant access in their own design tool."],
        ["Set notice accordingly", "Give yourself at least a day to look."],
        ["Open with their question", "Start from what they asked, then raise what you noticed."],
      ] },
      { kind: "prose", heading: "What a session is not", paragraphs: [
        "Say clearly that a critique does not include new artwork, source files or revisions. Otherwise a 60-minute fee can be read as buying a small design project.",
        "Also state your position on ideas sketched live: whether the client may use them freely or only under a later agreement.",
      ] },
      { kind: "list", heading: "Presenting yourself", intro: "Profile fields that help a visitor judge fit:", items: [
        "Disciplines you practise, listed as areas of expertise.",
        "Languages you can critique in.",
        "Your website or portfolio link.",
        "Social profiles that show current work.",
      ] },
      { kind: "table", heading: "Scheduling around studio work", columns: ["Setting", "Why a designer might use it"], rows: [
        ["Buffer before", "Reopen the client’s files and your notes"],
        ["Weekly maximum", "Keep project delivery from being crowded out"],
        ["Unavailable dates", "Protect handoff days and client presentations"],
        ["Slot intervals", "Group critiques into one part of the day"],
      ] },
      { kind: "prose", heading: "A hypothetical checkout critique", paragraphs: [
        "A small shop owner books thirty minutes because shoppers abandon payment on phones. They paste a prototype link and grant view access. You walk it on your own phone beforehand and note where a thumb cannot reach, where an error message is vague and where a field seems unnecessary.",
        "On the call you start with their question and ask them to complete the flow while you watch. Their hesitation often shows more than your notes. You close by naming one change to try first.",
      ] },
      { kind: "cards", heading: "Awkward situations", items: [
        ["Link has no access", "Email the client early in your notice period so the session is not spent on permissions."],
        ["Another designer’s work", "Critique the output respectfully and avoid guessing at the constraints they faced."],
        ["Client wants praise", "Agree what they are trying to achieve and judge the work against that."],
        ["Work is already printed", "Focus on what can still change and what to remember next time."],
      ] },
      { kind: "list", heading: "Questions for the booking form", intro: "These help you look at the work with the right eyes.", items: [
        "What is this design meant to get someone to do or feel?",
        "Which part are you least sure about, and why?",
        "What cannot change, such as an existing logo, platform or print deadline?",
        "Has anyone who would use it tried it yet?",
      ] },
    ],
    faqs: [
      ["Can I draw over their screen during the call?", "Annotation depends on the meeting tool you use. The booking only supplies the link and the scheduled time."],
      ["Can students pay a lower rate?", "You can publish a separate service with its own price or add a discount. Confirming student status is up to you."],
      ["Can clients upload files while booking?", "File upload at booking is not described in the design. Ask for a link instead."],
      ["Can my booking page carry my own visual identity?", "Profile and booking page customisation is intended; the exact options are [Placeholder: supported branding controls]."],
    ],
    related: ["/solutions/bookacall-for-freelancers", "/solutions/bookacall-for-product-consultants", "/features/booking-page-customization"],
  },
  "/solutions/bookacall-for-hr-consultants": {
    title: "BookACall for HR Consultants", heading: "People questions, handled with care from the first form",
    description: "BookACall for HR consultants: policy and hiring sessions, anonymised intake, jurisdiction limits and urgent requests.",
    lead: "HR queries often involve a real, identifiable person who is not in the room. Your intake and scope should protect them.",
    sections: [
      { kind: "list", heading: "Intake that stays anonymous", intro: "Tell clients to describe roles, never to name employees.", items: [
        "Country or region where the people concerned work.",
        "Rough headcount of the organisation.",
        "Category of question: hiring, policy, performance or exit.",
        "Whether any formal process or deadline is already running.",
      ] },
      { kind: "table", heading: "Sorting requests", columns: ["Request", "Fit for a booked call?"], rows: [
        ["Drafting an interview structure", "Yes, 60 minutes"],
        ["Sense-checking a leave policy outline", "Yes, 30 minutes"],
        ["Representing a company in a dispute", "No, separate engagement"],
        ["An urgent safety or harassment report", "No, follow proper channels at once"],
      ] },
      { kind: "prose", heading: "Law varies by place", paragraphs: [
        "Employment rules differ between India, the UAE and elsewhere. State which jurisdictions you work in, and make clear that general HR guidance is not legal advice unless you are qualified and engaged to give it.",
        "Put an urgent-matter note in your service description, since a slot several days away must not be mistaken for an emergency route.",
      ] },
      { kind: "cards", heading: "Calendar habits", items: [
        ["Payroll and review seasons", "Block predictable peaks ahead of time."],
        ["Recovery time", "Difficult cases deserve a buffer before the next client."],
        ["Honest notice", "Choose a minimum that lets you check the relevant jurisdiction’s position before you speak."],
        ["Daily ceiling", "Two sensitive conversations in a day may be enough; set the maximum to match."],
      ] },
      { kind: "prose", heading: "A hypothetical probation question", paragraphs: [
        "A founder with a small team books because a new hire is not working out and the probation period ends soon. Their form describes the role and the concern without naming anyone. You ask what expectations were written down, what feedback has been given and when.",
        "You can explain how a fair process is commonly structured, while being clear that the contract and local law decide what is permitted. If dismissal is on the table, you point them to a qualified employment lawyer before they act.",
      ] },
      { kind: "list", heading: "State these on your service page", intro: "Clients should know the edges before paying.", items: [
        "You advise the person who books and do not act as an investigator or mediator.",
        "Employee names and documents should not be entered in the booking form.",
        "What you will do if a call reveals a risk to someone’s safety.",
        "Whether a short written summary is included.",
      ] },
      { kind: "steps", heading: "Inside a 30-minute policy check", items: [
        ["Confirm the location", "Re-ask where staff are based before offering any view."],
        ["Separate practice from law", "Flag points that need a qualified employment lawyer."],
        ["Agree what to document", "Suggest what the client should record on their side."],
      ] },
      { kind: "table", heading: "Visibility for sensitive work", columns: ["Choice", "When it suits HR advice"], rows: [
        ["Public", "General services such as hiring process design"],
        ["Unlisted", "Referred clients and ongoing relationships"],
        ["Hidden", "While you are engaged on a matter that fills your capacity"],
      ] },
    ],
    faqs: [
      ["Can an employee book me about their own employer?", "They can use your link, so decide whether you accept such requests, particularly where you also advise employers, and say so on the page."],
      ["Do you store HR documents for clients?", "Document storage for client files is not described. Keep any material in your own secure process."],
      ["Can a company book on behalf of its manager?", "The person booking supplies contact details and pays at checkout; internal approval is for the company to manage."],
      ["Who can read the intake answers?", "The consultant sees customer information, and company administrators have access within their own company’s permissions."],
    ],
    related: ["/solutions/bookacall-for-leadership-coaches", "/solutions/bookacall-for-professional-services", "/trust-and-support/privacy-overview"],
  },
  "/solutions/bookacall-for-sales-consultants": {
    title: "BookACall for Sales Consultants", heading: "Pipeline clinics and pitch practice you can book",
    description: "For sales consultants: pipeline and pitch sessions, quarter-end availability, safe deal intake and outcome wording.",
    lead: "Sales teams want help close to a pitch or a quarter end. Offer sessions shaped around those moments.",
    sections: [
      { kind: "cards", heading: "Three useful offers", items: [
        ["Pitch rehearsal", "Thirty minutes: the client presents, you interrupt as a buyer would."],
        ["Stuck deal review", "Thirty minutes mapping who decides and what is missing."],
        ["Process design", "An hour on stages, handoffs and qualification rules."],
      ] },
      { kind: "steps", heading: "Preparing from the booking", items: [
        ["Learn the offer", "Ask what is sold and to whom."],
        ["Learn the cycle", "Ask the typical time from first talk to signature."],
        ["Pick the sticking point", "Ask where opportunities usually stall."],
        ["Anonymise accounts", "Request that prospect names are left out of the form."],
      ] },
      { kind: "prose", heading: "Quarter-end pressure", paragraphs: [
        "Demand can surge in the closing weeks of a client’s quarter, which may not match your own. A short minimum notice lets someone book before tomorrow’s meeting, so choose one you can also live with for your longer design sessions.",
        "Daily maximums matter, since role-play is tiring and a fifth rehearsal rarely gets your best objections.",
      ] },
      { kind: "list", heading: "Wording that keeps you safe", intro: "Describe your service, not their revenue.", items: [
        "Avoid stating or implying a close rate your client will achieve.",
        "Say that you advise and do not sell on their behalf.",
        "Note that follow-up documents are only included if listed.",
      ] },
      { kind: "table", heading: "Matching length to the exercise", columns: ["Exercise", "Length"], rows: [
        ["One objection that keeps coming up", "15 minutes"],
        ["Full pitch run-through with feedback", "30 minutes"],
        ["Redrawing the sales stages", "60 minutes"],
      ] },
      { kind: "prose", heading: "A hypothetical stuck deal", paragraphs: [
        "A salesperson books because a proposal has had no reply for three weeks. They describe the buyer as “a mid-sized distributor” without naming it. You ask who signs, who uses the product, what happens if the buyer does nothing and what was agreed as the next step.",
        "Often the useful finding is that no next step was ever agreed. You can draft the question they should ask, while leaving the message and the relationship in their hands.",
      ] },
      { kind: "cards", heading: "Giving practice feedback", items: [
        ["Start with the buyer", "Say how the pitch sounded from the other side of the table."],
        ["Pick two moments", "Replay where interest rose and where it dropped."],
        ["Rehearse again", "Let them retry the weakest answer before the time ends."],
        ["Leave a habit", "Suggest one thing to practise before the next real call."],
      ] },
      { kind: "list", heading: "Before a quarter-end rush", intro: "Prepare while things are quiet.", items: [
        "Decide how many rehearsals a day you can run well and set the maximum.",
        "Open any extra windows deliberately, then close them afterwards.",
        "Check that your cancellation wording covers a buyer meeting that is called off.",
        "Test that your calendar connection is still reading busy times.",
        "Keep a short set of buyer objections ready for each kind of product you commonly see.",
      ] },
    ],
    faqs: [
      ["Should I review a client’s proposal document first?", "Only if your service says so. Ask for names and prices to be removed, agree how it will be sent and count the reading time in your fee."],
      ["Can a manager book for a team member?", "Whoever books enters the contact details and pays. Make sure the person attending receives the meeting link."],
      ["What if a client wants me to join their sales call?", "That is different work from a consultation about selling. Agree it separately, with your own terms."],
      ["Can this connect to a client’s CRM?", "No CRM connector is part of the described design. API and webhook access are planned for general integration work."],
      ["Can I run a team training session?", "Group consultations are not available at first. Workshops with many attendees are better arranged separately."],
    ],
    related: ["/solutions/bookacall-for-marketing-consultants", "/solutions/bookacall-for-agencies", "/scheduling/advance-booking-configuration"],
  },
  "/solutions/bookacall-for-startup-mentors": {
    title: "BookACall for Startup Mentors", heading: "Office hours for early founders, without the queue",
    description: "BookACall for startup mentors: bookable office hours, stage-based intake, conflict and equity boundaries, no-show terms.",
    lead: "Think of it as office hours that fill themselves. Founders pick a slot, say where they are stuck and pay before it is confirmed.",
    sections: [
      { kind: "steps", heading: "Building your office hours", items: [
        ["Choose a block", "Perhaps one afternoon every other week, opened through your availability."],
        ["Offer compact sessions", "Fifteen or thirty minutes keeps founders focused."],
        ["Set intervals and buffers", "Leave a gap so one overrun does not delay everyone."],
        ["Close the window", "Limit how far ahead people can book, so the question is still live."],
      ] },
      { kind: "list", heading: "Stage-setting questions", intro: "Ask founders:", items: [
        "Do you have users yet, and are any paying?",
        "How long can you keep going on current resources?",
        "What would you do this week if we did not talk?",
      ] },
      { kind: "cards", heading: "Boundaries mentors should state", items: [
        ["No hidden investment pitch", "Say whether you are open to hearing about fundraising at all."],
        ["No equity by chat", "Any advisory role or shares need a written agreement outside the booking."],
        ["Confidentiality", "Warn founders that you may meet others in the same space."],
      ] },
      { kind: "prose", heading: "Missed sessions", paragraphs: [
        "Early founders juggle emergencies. Publish a rule for late cancellations and no-shows, and decide when you will waive it. Reminders are planned for both sides, which should reduce forgotten calls but cannot prevent them.",
        "Accelerators or incubators wanting several mentors can look at a company setup, with each mentor keeping separate availability.",
      ] },
      { kind: "prose", heading: "Pricing office hours", paragraphs: [
        "Early founders have little spare cash, while your time is limited. Some mentors may prefer a modest price on short sessions, others a promotional price for a particular period. Choose deliberately and set each currency by hand.",
      ] },
      { kind: "table", heading: "A hypothetical afternoon of office hours", intro: "Four short sessions with room to breathe between them.", columns: ["Time", "What is happening", "Your note"], rows: [
        ["2:00 PM", "Founder with an idea and no users", "Send them to speak with likely customers"],
        ["2:45 PM", "Two co-founders on one link, disagreeing on pricing", "Help frame a test, not pick a side"],
        ["3:30 PM", "Founder asking for investor introductions", "Repeat your stated position"],
        ["4:15 PM", "Return visit after a failed pilot", "Check history before joining"],
      ] },
      { kind: "list", heading: "Leave every founder with something", intro: "Short sessions work when they end deliberately.", items: [
        "One assumption they should check first.",
        "One thing they can stop doing.",
        "An honest word if the question is outside your experience.",
        "A clear sense of when another call would be worth paying for.",
      ] },
      { kind: "prose", heading: "Mentoring across sectors", paragraphs: [
        "Founders will arrive from industries you have never worked in. List the stages and problems you know on your profile rather than claiming every startup. When a question depends on regulation, hardware or a market you do not understand, say so within the first minutes and offer what is general: how to test an assumption, whom to interview, what to measure. An honest narrow mentor is more useful than a confident broad one.",
      ] },
    ],
    faqs: [
      ["Can I see what a founder asked last time?", "Consultation history is part of the consultant dashboard. Keep your own private notes for anything beyond the booking details."],
      ["What if more founders want slots than I offer?", "A waiting list is not described. Open another window when you can, or let the visible availability speak for itself."],
      ["Can an accelerator pay for founders’ sessions?", "Checkout is built for the person booking to pay. Sponsored vouchers or credits are not described."],
      ["Can I keep my office hours invite-only?", "Yes, an unlisted profile is reachable only by those who hold the link."],
    ],
    related: ["/solutions/bookacall-for-founders", "/solutions/bookacall-for-startups", "/solutions/bookacall-for-mentors"],
  },
  "/solutions/bookacall-for-leadership-coaches": {
    title: "BookACall for Leadership Coaches", heading: "Support for new and growing managers",
    description: "For leadership coaches: sessions for first-time and mid-level managers, situation-based intake and between-session gaps.",
    lead: "Many of your clients are leading people for the first time. They need help with a situation this week as much as a long development arc.",
    sections: [
      { kind: "table", heading: "Offers tied to situations", columns: ["Situation", "Service", "Length"], rows: [
        ["A hard conversation tomorrow", "Rehearsal call", "30 min"],
        ["First month leading a team", "Foundations session", "60 min"],
        ["A decision to delegate", "Quick check-in", "15 min"],
      ] },
      { kind: "prose", heading: "Two speeds of booking", paragraphs: [
        "Rehearsal calls benefit from short notice, while development sessions can be planned further out. Because notice and window settings shape when people can book, check how they apply to each service before promising rapid help. [Placeholder: whether booking rules can differ per service].",
      ] },
      { kind: "list", heading: "Reflective intake", intro: "Invite thought without asking for gossip.", items: [
        "What is happening, described without naming anyone?",
        "What outcome do you want for your team and for yourself?",
        "What are you tempted to avoid?",
      ] },
      { kind: "cards", heading: "Between sessions", items: [
        ["Rebooking", "Clients return to your link for the next session when ready."],
        ["Continuity", "Check past bookings to see how long it has been."],
        ["Feedback", "A rating request after sessions can show which format helps."],
        ["Accountability", "Agree any homework in the call; the platform does not track tasks."],
      ] },
      { kind: "prose", heading: "Pitfalls with newer managers", paragraphs: [
        "A client may want you to say who is right in a team conflict, based on one side of the story. Help them prepare their own questions instead. Watch also for sessions that become venting every time; a gentle check on what changed since the last call keeps the work useful. Set evening windows if clients cannot speak freely from the office.",
      ] },
      { kind: "steps", heading: "A hypothetical rehearsal call", intro: "A first-time team lead must tell a colleague that their work is slipping.", items: [
        ["Hear the facts", "Ask for specific examples rather than a general impression of attitude."],
        ["Name the aim", "Decide together what should be different after the conversation."],
        ["Practise the opening", "The client says the first two sentences aloud until they sound like their own."],
        ["Try a hard reply", "You answer defensively so they can stay calm and curious."],
        ["Plan the follow-up", "Agree when they will check in with the colleague."],
      ] },
      { kind: "list", heading: "When to point elsewhere", intro: "Some situations are not coaching questions.", items: [
        "Allegations of harassment or discrimination belong with the organisation’s formal process.",
        "Dismissal or contract questions need HR and qualified legal help.",
        "Signs of serious distress call for appropriate health support.",
      ] },
      { kind: "cards", heading: "Describing yourself to new managers", items: [
        ["Your own background", "Say which kinds of teams you have led, without implying a qualification you lack."],
        ["Your style", "Tell them whether you mostly ask questions or also offer direct advice."],
        ["Your limits", "Name the matters you hand to HR, legal or health professionals."],
        ["Your languages", "Rehearsing a hard conversation works best in the language it will happen in."],
      ] },
    ],
    faqs: [
      ["Can I coach several managers at the same company?", "Yes, as separate bookings. Be careful that nothing one person says reaches another, and say how you handle that."],
      ["Do clients get reminded before a rehearsal?", "Reminders are designed for a day, an hour and fifteen minutes ahead, though a last-minute booking will naturally miss the earlier ones."],
      ["Is a 90-minute workshop possible?", "The default lengths are 15, 30 and 60 minutes. Custom durations are a future addition, and group sessions are on the roadmap."],
      ["Should an employer see what a manager booked?", "A manager booking personally is a customer of yours. Be clear about any reporting arrangement before an employer is involved."],
    ],
    related: ["/solutions/bookacall-for-executive-coaches", "/solutions/bookacall-for-hr-consultants", "/features/consultation-reviews"],
  },
  "/solutions/bookacall-for-business-mentorship": {
    title: "BookACall for Business Mentorship", heading: "Finding and booking a business mentor’s time",
    description: "How business mentorship sessions work on BookACall, from the mentee’s preparation to the mentor’s settings.",
    lead: "Business mentorship is a conversation between someone building and someone who has been there. This page covers both seats.",
    notice: "Monthly mentorship subscriptions and recurring bookings are roadmap items. Sessions are initially booked one at a time.",
    sections: [
      { kind: "table", heading: "Two sides of a session", columns: ["Stage", "Mentee", "Mentor"], rows: [
        ["Before", "Picks a service and writes the question", "Reads the topic and answers"],
        ["Booking", "Chooses a time and pays", "Receives a notification"],
        ["During", "Joins from the meeting link", "Shares experience and options"],
        ["After", "May leave feedback", "Reviews history before any return visit"],
      ] },
      { kind: "list", heading: "How a mentee can choose well", intro: "Profiles are meant to support these checks.", items: [
        "Does the mentor’s stated expertise match your sector or problem?",
        "Do they speak a language you think in comfortably?",
        "Is the cancellation policy one you can accept?",
        "Is the price right for one question, not a whole plan?",
      ] },
      { kind: "prose", heading: "A rhythm that works without subscriptions", paragraphs: [
        "Agree at the end of a session roughly when to meet next, and what the mentee will have done by then. The mentee then books that date through the same link. It takes a little more effort than an automatic series, and it means nobody pays for a meeting that has lost its purpose.",
      ] },
      { kind: "prose", heading: "Expectations", paragraphs: [
        "Mentorship offers judgement, not certainty. A mentee remains responsible for business decisions, and legal, tax or investment matters need suitably qualified help. Years of experience shown on a profile are self-declared.",
      ] },
      { kind: "cards", heading: "Session lengths for common needs", items: [
        ["Fifteen minutes", "A mentee checks one choice, such as which of two suppliers to approach first."],
        ["Thirty minutes", "A single problem, for instance a stalled hire or a pricing worry."],
        ["Sixty minutes", "A wider review of where the business stands and what to stop doing."],
      ] },
      { kind: "steps", heading: "A hypothetical mentee’s first booking", intro: "A bakery owner wants to know whether to start supplying cafés.", items: [
        ["Find a fit", "She reads profiles and chooses a mentor whose expertise mentions food wholesale."],
        ["Write the question", "Her description gives current output, staff and the café that has approached her."],
        ["Pay to confirm", "The slot is held during checkout and confirmed after verified payment."],
        ["Talk it through", "The mentor asks about margins, credit terms and who would bake the extra orders."],
        ["Decide later", "She tests a small trial order, then books again only if a new question comes up."],
      ] },
      { kind: "table", heading: "Mentor, consultant or coach?", intro: "Choosing the right kind of help saves a fee.", columns: ["You need", "Look for"], rows: [
        ["Judgement from someone who has built a business", "A mentor"],
        ["Analysis and a recommendation on a defined problem", "A consultant"],
        ["Help changing how you work or lead", "A coach"],
        ["A formal legal or tax answer", "A qualified professional"],
      ] },
      { kind: "list", heading: "Mentor’s checklist before publishing", intro: "Make the offer easy to judge for someone who has never met you.", items: [
        "Name the businesses or problems you can speak about from experience.",
        "State the length and price of each option, with what it realistically covers.",
        "Say whether you read documents beforehand.",
        "Set a weekly maximum that leaves your own work intact.",
      ] },
    ],
    faqs: [
      ["Can I reschedule if my week changes?", "Where the mentor’s policy permits it, your secure booking link lets you choose another available time."],
      ["Does a mentor see my phone number?", "Name, email, mobile number and your topic are collected at booking, and the consultant can view customer information."],
      ["Can I browse for a business mentor?", "An explore-consultants page is part of the planned pages. Only public profiles are discoverable."],
      ["What happens if the mentor cancels?", "You are designed to be notified, and refund handling follows the applicable policy."],
    ],
    related: ["/solutions/bookacall-for-personal-mentorship", "/solutions/bookacall-for-startup-mentors", "/resources/business-mentorship-guides"],
  },
  "/solutions/bookacall-for-personal-mentorship": {
    title: "BookACall for Personal Mentorship", heading: "A private hour about your own direction",
    description: "Personal mentorship on BookACall: private booking, gentle intake, what mentors should not cover and how to rebook.",
    lead: "Not every question is about a company. Sometimes a person wants a trusted view on study, work, confidence or a life change.",
    sections: [
      { kind: "cards", heading: "If you are booking", items: [
        ["No sign-up required", "Enter your contact details at booking and manage it by secure link."],
        ["Say only what helps", "A sentence or two on your topic is enough to start."],
        ["Check the time shown", "Slots appear in your own timezone."],
        ["Know the terms", "Read the rescheduling and refund policy before paying."],
      ] },
      { kind: "prose", heading: "If you are mentoring", paragraphs: [
        "Choose a service name that signals warmth and limits, such as “a conversation about your next step”. Keep intake questions optional wherever they touch family, health or money.",
        "Plan what you will do if someone is in distress or needs care you cannot give. Put plain wording on your page that mentorship is not counselling, therapy or crisis support, and know where you would direct them.",
      ] },
      { kind: "list", heading: "Gentle prompts", intro: "Examples of optional questions:", items: [
        "What has been on your mind lately?",
        "What would feel like a good use of this time?",
        "Is there anything I should be careful about?",
      ] },
      { kind: "steps", heading: "Looking after both people", items: [
        ["Space sessions out", "Give yourself a pause between personal conversations."],
        ["End on a next step", "Agree one small action the mentee chooses."],
        ["Let them decide about returning", "No automatic series is created."],
      ] },
      { kind: "prose", heading: "When to meet", paragraphs: [
        "Personal conversations often happen outside working hours. A mentor might open two evenings a week and cap them firmly, so generosity does not take over family time.",
      ] },
      { kind: "prose", heading: "A hypothetical hour about changing course", paragraphs: [
        "Someone in their late twenties books because they are thinking of leaving a stable job to study again. They write only two lines. The mentor begins by asking what prompted the thought and what they are afraid of losing, then shares what a similar turn was like, without suggesting it will go the same way.",
        "Nothing is decided on the call. The person leaves with a list of things to find out: costs, how long their savings would last and who else is affected.",
      ] },
      { kind: "table", heading: "Mentorship and other kinds of help", intro: "Knowing the difference protects both people.", columns: ["If the need is", "Better source"], rows: [
        ["Perspective on a choice", "A mentor"],
        ["Persistent low mood or anxiety", "A qualified health professional"],
        ["Immediate danger or crisis", "Local emergency services or a crisis line"],
        ["Debt, visas or legal rights", "A specialist adviser"],
      ] },
      { kind: "list", heading: "Privacy habits for both sides", intro: "Personal subjects deserve some care beyond the platform.", items: [
        "Join from a place where you will not be overheard.",
        "Use an email address that only you read, since the meeting link is sent there.",
        "Share no more about other people than the question needs.",
        "Agree whether either of you will keep notes, and why.",
        "Do not record without clear permission from the other person.",
      ] },
    ],
    faqs: [
      ["Can I book a session as a gift for someone?", "Gift bookings are not described. The person attending should ideally enter their own details and choose the time."],
      ["What if I feel the mentor is not right for me?", "You are not committed to a series. Leave honest feedback if you wish and choose someone else next time."],
      ["Can someone under age book a session?", "[Placeholder: minimum age and guardian consent policy]. Mentors should not accept minors without a clear, lawful arrangement."],
      ["Will my topic appear on a public page?", "No. Booking details are not part of the public profile; they go to the consultant and permitted administrators."],
    ],
    related: ["/solutions/bookacall-for-business-mentorship", "/solutions/bookacall-for-mentors", "/features/consultation-booking"],
  },
  "/solutions/bookacall-for-strategy-sessions": {
    title: "BookACall for Strategy Sessions", heading: "Designing a strategy session people can act on",
    description: "How to design and sell a one-off strategy session: agenda, intake, length, preparation time and a clear finish.",
    lead: "This is about the session itself, whoever runs it. A good one has a question going in and a choice or next step coming out.",
    sections: [
      { kind: "table", heading: "A sample 60-minute agenda", intro: "Adapt the split to your style.", columns: ["Minutes", "Purpose"], rows: [
        ["0 to 10", "Confirm the decision and constraints"],
        ["10 to 30", "Examine the options and assumptions"],
        ["30 to 50", "Stress-test the preferred route"],
        ["50 to 60", "Name next steps and open risks"],
      ] },
      { kind: "list", heading: "Write the service description around outcomes", intro: "Cover each point in plain words:", items: [
        "The kind of decision this session suits.",
        "What the customer should prepare.",
        "What they will leave with, and whether anything written follows.",
        "What is outside scope.",
      ] },
      { kind: "cards", heading: "Settings that support preparation", items: [
        ["Minimum notice", "Long enough to read the brief properly."],
        ["Post-call buffer", "Time to send promised notes the same day."],
        ["Weekly cap", "Fewer sessions, each prepared with care."],
      ] },
      { kind: "prose", heading: "Edge cases to decide now", paragraphs: [
        "What if the customer’s brief reveals a topic you cannot help with? Say whether you will reschedule, refund or redirect. What if they join late? State whether the session still ends at the booked time.",
        "If the meeting link cannot be generated after payment, the booking is designed to stay confirmed while creation is retried, so customers need not pay again.",
      ] },
      { kind: "list", heading: "Intake that makes the agenda possible", intro: "Ask the customer to answer these when booking:", items: [
        "Which choice must be made, and by whom?",
        "What would make you reverse your current preference?",
        "Which facts are known and which are guesses?",
      ] },
      { kind: "prose", heading: "A hypothetical session on pricing a new service", paragraphs: [
        "A design studio books an hour to decide between a fixed fee and a day rate for a new offer. Their brief lists three past projects in outline and the worry that scope keeps growing. The consultant reads it, then opens by confirming the decision date and who has authority.",
        "By the end they have chosen to try a fixed fee on a narrow package, written down what would make them abandon it and set a date to review. The session produced a decision with a way out, which is more useful than a general discussion of pricing theory.",
      ] },
      { kind: "cards", heading: "Hosting moves that keep the hour on track", items: [
        ["Park it", "Note side topics visibly and return only if time remains."],
        ["Ask for the opposite", "Have the customer argue for the option they dislike."],
        ["Check the clock aloud", "Say when you are moving from exploring to choosing."],
        ["Write the decision", "Read it back so both sides hear the same thing."],
      ] },
      { kind: "steps", heading: "Preparing in the days before", intro: "Preparation is part of what the customer pays for.", items: [
        ["Read the brief twice", "Mark what is stated as fact and what is hoped."],
        ["Draft three questions", "Choose ones whose answers could change the recommendation."],
        ["Sketch the counter-case", "Know the strongest argument against the obvious route."],
      ] },
    ],
    faqs: [
      ["Can the customer invite their business partner?", "The booking is made by one person and group payments are roadmap. State whether a partner may join the same meeting."],
      ["Should I send the notes afterwards?", "Only if your description says so. Send them yourself, since document delivery is not part of the booking flow."],
      ["Can I offer a shorter version?", "Yes, add a 30-minute duration with its own price, and narrow the promised outcome to match."],
      ["Can the same session be priced for companies and individuals?", "Create two clearly labelled services. The platform does not check which kind of buyer chooses each."],
    ],
    related: ["/solutions/bookacall-for-business-strategists", "/solutions/bookacall-for-expert-consultations", "/features/flexible-meeting-durations"],
  },
  "/solutions/bookacall-for-technical-consultations": {
    title: "BookACall for Technical Consultations", heading: "From error log to answer in a scheduled call",
    description: "Planning technical consultations on BookACall: triage by length, safe information sharing and meeting setup.",
    lead: "A technical consultation succeeds when the problem is described well and access is handled safely. Here is how to arrange for both.",
    sections: [
      { kind: "table", heading: "Triage by length", columns: ["Length", "Good for", "Poor for"], rows: [
        ["15 min", "One yes-or-no technical choice", "Debugging an unknown fault"],
        ["30 min", "A reproducible problem", "Full system review"],
        ["60 min", "Architecture discussion", "Hands-on implementation"],
      ] },
      { kind: "steps", heading: "Customer preparation", items: [
        ["Write the symptom", "What fails, where and since when."],
        ["Strip sensitive values", "Remove tokens, passwords and personal data before pasting anything."],
        ["Test your setup", "Make sure screen sharing works on the chosen meeting tool."],
        ["Bring the right person", "Someone able to change settings should be present."],
      ] },
      { kind: "prose", heading: "Consultant safeguards", paragraphs: [
        "Avoid taking remote control of production systems on the strength of a short booking. If you must look at live data, get written permission through your own paperwork. Say in the description that advice is based on what the customer shows you.",
        "Meeting links are to be protected, and a Zoom host start URL is never shown to customers.",
      ] },
      { kind: "list", heading: "Urgency", intro: "A booking page is not an incident hotline.", items: [
        "State the earliest you can usually meet through your notice setting.",
        "Tell people with a live outage to use their support contract.",
        "Keep a small weekly cap if you accept short-notice requests.",
      ] },
      { kind: "cards", heading: "A useful ending", items: [
        ["Likely cause", "State what you think is wrong and how confident you are."],
        ["Next check", "Give one action that would confirm or rule it out."],
        ["Stop condition", "Say when the team should bring in deeper, hands-on help."],
      ] },
      { kind: "prose", heading: "A hypothetical slow-report problem", paragraphs: [
        "A team books thirty minutes because a monthly report now takes far too long to run. Their description says when the slowness began, what changed around then and what they have tried. The consultant asks them to bring the query plan or timing output with customer values removed.",
        "On the call the person with database access shares their screen. The likely cause is identified or narrowed, one safe check is agreed for a test environment, and nobody edits production while the clock is running.",
      ] },
      { kind: "table", heading: "Where things go wrong", intro: "Handle the logistics before they consume the technical time.", columns: ["Problem", "Prevention"], rows: [
        ["Screen sharing blocked by company policy", "Ask the customer to test the chosen tool beforehand"],
        ["Nobody present has access", "Name the required role in the service text"],
        ["Error cannot be reproduced", "Request saved logs from the last occurrence"],
        ["Question is a different technology", "Screen the topic and cancel early if needed"],
      ] },
      { kind: "list", heading: "What a good problem description contains", intro: "Customers can use this as a template when booking.", items: [
        "The component or service involved and its version as you know it.",
        "The first time the problem was seen and how often it happens.",
        "What changed shortly before, including configuration and traffic.",
        "What has been tried, and the result of each attempt.",
        "What a successful call would let you do next.",
      ] },
    ],
    faqs: [
      ["Can I send logs through the booking form?", "The form collects a topic, description and questionnaire answers. File upload is not described, so agree a safe channel separately."],
      ["Which meeting tools can we use?", "Google Meet, Zoom or a manual link chosen by the consultant."],
      ["Can a consultation be priced in dollars?", "USD, INR and AED are the initial currencies, subject to an eligible payment configuration."],
      ["What if the issue is not solved in time?", "State your position in advance. A further session would be a new booking."],
    ],
    related: ["/solutions/bookacall-for-software-developers", "/solutions/bookacall-for-technology-consultants", "/features/automatic-meeting-generation"],
  },
  "/solutions/bookacall-for-investment-discussions": {
    title: "BookACall for Investment Discussions", heading: "Scheduling investment conversations with clear limits",
    description: "Booking investment discussions on BookACall: honest labelling, no earnings promises, confidentiality and legal duties.",
    lead: "Investment discussion is listed as an example service. A booking arranges a conversation only; it is not an offer, a recommendation or a promise of funding or returns.",
    sections: [
      { kind: "cards", heading: "Say which conversation this is", items: [
        ["Founder seeking feedback", "Comments on how a business is explained to potential backers."],
        ["Learning about a process", "General questions about how fundraising tends to be organised."],
        ["Sector conversation", "An exchange of views with no securities being recommended."],
      ] },
      { kind: "list", heading: "Put these statements in front of the customer", intro: "Have qualified counsel check the wording for your jurisdiction.", items: [
        "Paying for time does not buy investment or an introduction.",
        "Nothing discussed is personal financial advice unless you are authorised and engaged to give it.",
        "No outcome, valuation or return is guaranteed.",
        "Confidentiality is not assumed without a written agreement.",
      ] },
      { kind: "prose", heading: "Consider whether to charge at all", paragraphs: [
        "In some places and programmes, charging founders to pitch is restricted or viewed as poor practice. Check rules and norms that apply to you before publishing a paid service that could be read that way. Responsibility for that judgement sits with the person offering the session.",
      ] },
      { kind: "steps", heading: "A careful setup", items: [
        ["Use unlisted visibility", "Limit who can reach the page."],
        ["Ask for a summary only", "No financial statements or identity documents in the form."],
        ["Give yourself notice", "Time to decline an unsuitable request and refund it."],
      ] },
      { kind: "table", heading: "Length and scope", columns: ["Length", "Scope to describe"], rows: [
        ["30 minutes", "Feedback on one explanation of the business"],
        ["60 minutes", "Open discussion of a sector or a fundraising process"],
      ] },
      { kind: "prose", heading: "A hypothetical founder feedback call", paragraphs: [
        "A founder books thirty minutes to hear how their explanation of the business sounds to an outsider. The person offering the session states at the start that they are not considering an investment and will make no introductions. They listen, say which claims were unclear and which would need evidence, and stop there.",
        "If the founder asks whether the company is worth backing, the answer is that the session cannot give that view.",
      ] },
      { kind: "list", heading: "Before you accept a booking", intro: "Screen each request against these points.", items: [
        "Is the person seeking feedback, or expecting money to follow?",
        "Do you hold inside information about this company or its rivals?",
        "Would your employer or fund permit this conversation, paid or unpaid?",
        "Is the customer in a place where you are allowed to discuss the subject?",
        "Does the topic ask for a recommendation about a specific security?",
      ] },
      { kind: "table", heading: "Language to avoid on the page", columns: ["Instead of", "Write"], rows: [
        ["Pitch to an investor", "Feedback on how you describe your business"],
        ["Get funded", "Discuss how fundraising processes tend to work"],
        ["Stock tips", "No securities recommendations are given"],
      ] },
      { kind: "prose", heading: "For the person booking", paragraphs: [
        "Before paying, read what the service says it will cover and what it rules out. Do not send financial statements, bank details or identity documents through the booking form. Treat any pressure to move money, or any promise of returns, as a reason to stop and seek independent advice.",
      ] },
    ],
    faqs: [
      ["Can I record the session for my partners?", "Recording is not a function of the booking design. Any recording through your meeting tool needs consent and must follow applicable law."],
      ["What happens to the fee if I decline the request?", "Cancel under your published terms and refund it; the refund is tracked separately from the cancellation."],
      ["Does BookACall handle investments or take funds into a deal?", "No. Payment is for the consultation booking alone."],
      ["Are consultants vetted as investors?", "No vetting of investor status is described, so customers should do their own checks."],
    ],
    related: ["/solutions/bookacall-for-financial-advisors", "/solutions/bookacall-for-startup-mentors", "/features/cancellation-management"],
  },
  "/solutions/bookacall-for-professional-guidance": {
    title: "BookACall for Professional Guidance", heading: "Ask someone who does the job you are asking about",
    description: "For people seeking professional guidance: picking a consultant, preparing questions, paying and managing a booking.",
    lead: "This page is for the person with the question. Perhaps you are changing field, preparing for a licence or facing a first client.",
    sections: [
      { kind: "steps", heading: "From question to call", items: [
        ["Open a profile", "Read the introduction, expertise and services."],
        ["Pick length and currency", "The matching price is shown."],
        ["Choose a slot", "Only available times are offered."],
        ["Describe your situation", "Add topic, details and any requested answers."],
        ["Pay to confirm", "Your slot is held during checkout and released if payment times out."],
      ] },
      { kind: "list", heading: "Prepare three things", intro: "You will get more from the time if you have:", items: [
        "Your question written in one sentence.",
        "Two facts about your situation that change the answer.",
        "A note of what you will decide afterwards.",
      ] },
      { kind: "table", heading: "Picking a length", columns: ["If you want", "Book"], rows: [
        ["One clear answer", "15 minutes"],
        ["Advice on a defined problem", "30 minutes"],
        ["To think a path through", "60 minutes"],
      ] },
      { kind: "prose", heading: "Use judgement", paragraphs: [
        "Profile claims such as years of experience are the consultant’s own statements. Where a matter needs a licensed professional, confirm credentials independently. Guidance informs your choice; it does not make it for you.",
      ] },
      { kind: "cards", heading: "Signs a profile suits your question", items: [
        ["Matching expertise", "The listed areas mention your field or the task itself, not only a broad job title."],
        ["Clear service text", "You can tell what is covered, what is excluded and what to bring."],
        ["Shared language", "The consultant lists one you are comfortable explaining details in."],
        ["Workable policy", "You could still change the time if something at your end moved."],
      ] },
      { kind: "prose", heading: "A hypothetical first client question", paragraphs: [
        "Someone has just agreed their first freelance translation job and does not know what to put in writing. They find a translator with a public profile, choose thirty minutes and describe the job without naming the client. They ask for two things: which points to agree before starting and how to handle changes.",
        "They arrive with a draft email. By the end they know what to ask the client and which matters, such as contract wording, they should check with someone qualified.",
      ] },
      { kind: "list", heading: "After the call", intro: "Make the fee count while the conversation is fresh.", items: [
        "Write down the answer in your own words the same day.",
        "Do the first action before it slips.",
        "Check any rule or requirement against an official source.",
        "Leave feedback that would help the next person choose.",
      ] },
      { kind: "table", heading: "If something changes after you pay", columns: ["Situation", "What to do"], rows: [
        ["You cannot attend", "Use your secure link to reschedule or cancel within the policy"],
        ["The consultant cancels", "Check the notice and how the refund will be handled"],
        ["The meeting link is missing", "Look for a later message while creation is retried"],
        ["The time looks wrong", "Compare the timezone shown with the one you are in now"],
      ] },
    ],
    faqs: [
      ["Do I need an account to ask a question?", "No. You book with your contact details and return through the secure link sent to you."],
      ["Can I ask the consultant something before paying?", "A pre-booking chat is not described. Read the service text, and use the consultant’s listed website or social links if you are unsure."],
      ["What if the payment goes through but no link arrives?", "The design keeps the booking confirmed while meeting creation is retried, with administrators alerted if it remains unresolved."],
      ["Can I move my booking?", "Yes, where the consultant’s policy allows, using the secure link in your confirmation."],
    ],
    related: ["/marketing/customer-booking-experience", "/solutions/bookacall-for-expert-consultations", "/solutions/bookacall-for-career-mentors"],
  },
  "/solutions/bookacall-for-online-coaching": {
    title: "BookACall for Online Coaching", heading: "Running a coaching practice entirely over video",
    description: "Online coaching with BookACall: meeting providers, timezones, daylight saving, reminders and handling bad connections.",
    lead: "When every client is remote, the practical details carry the experience: the right link, the right time and a plan for when video fails.",
    notice: "Group coaching, packages and recurring sessions are on the roadmap, not in the initial design.",
    sections: [
      { kind: "table", heading: "Choosing your meeting method", columns: ["Option", "Consider"], rows: [
        ["Google Meet", "Created with a calendar event after payment is verified"],
        ["Zoom", "Needs your connected Zoom account; waiting room supported by design"],
        ["Manual link", "You maintain it and keep strangers out"],
      ] },
      { kind: "prose", heading: "Clients across the world", paragraphs: [
        "You publish hours in your own timezone and each client sees them in theirs. Daylight saving changes are meant to be handled automatically, yet it is still worth telling long-standing clients that your usual hour may look different to them for part of the year.",
        "Avoid opening very late or very early windows just to suit every region. Pick the markets you can serve well.",
      ] },
      { kind: "list", heading: "A connection-failure plan", intro: "Write it into your service description.", items: [
        "How long you will wait in the meeting room.",
        "Whether you switch to a phone call, using the number given at booking.",
        "When a disrupted session is rescheduled without charge.",
      ] },
      { kind: "cards", heading: "Selling online", items: [
        ["Your link", "Place it in bios, newsletters and course material."],
        ["Reminders", "Day-before and same-day emails help clients show up."],
        ["Profile text", "Say plainly that every session is by video, in which languages and what the client needs."],
        ["Currencies", "Set an amount by hand for each currency you offer to overseas clients."],
      ] },
      { kind: "prose", heading: "A hypothetical session that drops out", paragraphs: [
        "Twenty minutes into an hour, a client’s connection fails. Following the plan on your page, you wait in the room, then call the number given at booking. You finish the conversation by phone and, because most of the time was used, do not offer a free repeat. Had the failure come in the first minutes, your rule would have offered a new time.",
      ] },
      { kind: "list", heading: "Practice setup before the first client", intro: "Do a dry run with a friend.", items: [
        "Book yourself from a phone and read every message that arrives.",
        "Join the meeting from both sides and test the waiting room if using Zoom.",
        "Check how your slots look from another timezone.",
        "Confirm that your connected calendar blocks a test appointment.",
      ] },
      { kind: "steps", heading: "Opening a remote session well", items: [
        ["Join a few minutes early", "Check sound and camera before the client arrives."],
        ["Ask about their surroundings", "Confirm they can speak privately where they are."],
        ["Agree the finish time", "Say it aloud, since clocks and timezones can confuse."],
        ["Close with the next move", "Remind them where your booking link is if they want another session."],
      ] },
      { kind: "prose", heading: "Session lengths on screen", paragraphs: [
        "Thirty minutes often suits a focused video check-in, while sixty leaves room for deeper work. Keep a buffer between calls so you can step away from the screen.",
      ] },
      { kind: "list", heading: "Tell clients this before they join", intro: "A short note on your service page saves minutes of every session.", items: [
        "Find a private room and headphones if others are nearby.",
        "Open the meeting link from the confirmation a few minutes early.",
        "Keep your phone close in case video fails.",
        "Have your one question for the day written down.",
      ] },
    ],
    faqs: [
      ["Can a client join from a phone?", "That depends on the meeting tool, and the booking pages themselves are designed mobile-first."],
      ["What if my Zoom connection stops working?", "A paid booking stays confirmed with the meeting marked as pending while creation is retried. Check your connection and tell the client if time is short."],
      ["Can I send coaching over WhatsApp?", "WhatsApp notifications are an optional integration for messages. Coaching sessions run through a meeting link."],
      ["Are sessions recorded for clients?", "Recording is not a platform function. Use your meeting tool only with consent."],
    ],
    related: ["/solutions/bookacall-for-coaches", "/scheduling/international-scheduling", "/features/zoom-integration"],
  },
  "/solutions/bookacall-for-knowledge-monetization": {
    title: "BookACall for Knowledge Monetization", heading: "Putting a price on what you know, one call at a time",
    description: "Thinking about earning from expertise: what to offer, how to price, payment realities and no promise of income.",
    lead: "Live consultation is one way to be paid for knowledge. It trades your time directly, so choose what is worth trading.",
    sections: [
      { kind: "list", heading: "Find a sellable question", intro: "Signs that something you know could be a service:", items: [
        "People already ask you about it without being prompted.",
        "The answer depends on their situation, so an article is not enough.",
        "You can help within 15, 30 or 60 minutes.",
        "You are allowed to share it under your contracts and professional rules.",
      ] },
      { kind: "steps", heading: "Test before expanding", items: [
        ["Publish one service", "Name the question plainly."],
        ["Set a starting price", "Choose an amount you would be content to deliver at."],
        ["Share it where the questions come from", "Reply to requests with your link."],
        ["Review the pattern", "Look at bookings, popular services and feedback, then adjust."],
      ] },
      { kind: "table", heading: "What sits between price and payout", intro: "Check each before you count on a figure.", columns: ["Item", "Why it matters"], rows: [
        ["Gateway fee", "Charged by the payment provider"],
        ["Platform commission or booking fee", "Configurable; no rates are published"],
        ["Tax", "Depends on your circumstances"],
        ["Refunds", "Reduce what you keep"],
        ["Settlement model", "Decides who receives money first"],
      ] },
      { kind: "prose", heading: "A realistic view", paragraphs: [
        "No level of demand or income is promised. Some pages may receive no bookings, especially without an audience that already trusts the consultant. Treat early weeks as a test of whether the offer is clear, not as a forecast.",
      ] },
      { kind: "prose", heading: "Count the unpaid minutes", paragraphs: [
        "A 30-minute call can take an hour once reading, setup and follow-up are included. Weigh that when choosing an amount.",
      ] },
      { kind: "table", heading: "From knowledge to service title", intro: "Hypothetical examples of narrowing a broad skill into something bookable.", columns: ["What you know", "Too broad", "Bookable"], rows: [
        ["Home gardening", "Gardening advice", "Planning a first balcony vegetable bed"],
        ["Spreadsheets", "Excel help", "Untangling one monthly reporting sheet"],
        ["Event running", "Events consulting", "Reviewing a plan for a small conference"],
      ] },
      { kind: "prose", heading: "A hypothetical first month", paragraphs: [
        "Someone who has run a community choir publishes one 30-minute service on starting a group. A few people who had already asked receive the link. Some book, others do not reply once a price is visible. The host learns that questions cluster around finding a venue, and renames the service to say so.",
        "That is a normal result to plan for: a small test that sharpens the offer, with no assumption that bookings will grow.",
      ] },
      { kind: "cards", heading: "Reading early results", items: [
        ["Visits but no bookings", "The title or price may not match what people expected; ask a few of them."],
        ["Bookings that run over", "The promise is probably wider than the length can hold."],
        ["Cancellations", "Check whether your open times suit the people asking."],
        ["Repeat questions", "A free written answer may serve many people, leaving calls for harder cases."],
      ] },
      { kind: "list", heading: "What not to sell", intro: "Some knowledge should not be offered for a fee through a booking page.", items: [
        "Anything covered by an employer’s or client’s confidentiality terms.",
        "Advice that requires a licence you do not hold.",
        "Promises of results you cannot control.",
      ] },
    ],
    faqs: [
      ["Do I need to register a business first?", "That depends on where you are and how you are paid. Payment provider onboarding may also set conditions; take qualified advice."],
      ["Can I do this alongside a job?", "Check your employment contract. If it is allowed, availability windows and maximums let you confine calls to your own time."],
      ["Can I sell recorded courses or files here?", "No. The design covers scheduled consultations, not digital downloads."],
      ["Can I change prices often?", "You can; existing bookings keep their original pricing information."],
    ],
    related: ["/marketing/consultation-monetization", "/payments/consultation-pricing", "/solutions/bookacall-for-independent-professionals"],
  },
  "/solutions/bookacall-for-expert-consultations": {
    title: "BookACall for Expert Consultations", heading: "When the caller needs depth in one narrow field",
    description: "Expert consultations on BookACall for niche specialists: precise service naming, screening questions and credential care.",
    lead: "A niche specialist may get few requests, each quite specific. Precision matters more than volume.",
    sections: [
      { kind: "prose", heading: "Name the specialty exactly", paragraphs: [
        "“Consultation” tells a visitor nothing. A title such as “cold-chain packaging questions” or “first-time export paperwork overview” lets the right person recognise you and the wrong one move on. Mirror that wording in your expertise and consultation categories.",
      ] },
      { kind: "list", heading: "Screening questions", intro: "Use these to learn whether the case is inside your field.", items: [
        "Which product, material or process does this concern?",
        "In which country does it apply?",
        "What have other specialists or documents already told you?",
        "Do you need an explanation, a review or a second opinion?",
      ] },
      { kind: "cards", heading: "Handling mismatches", items: [
        ["Outside your field", "Decline early and refund according to your published terms."],
        ["Needs formal work", "An opinion for court, certification or sign-off requires its own engagement."],
        ["Conflicting interest", "Refuse if a current client or employer is on the other side."],
      ] },
      { kind: "table", heading: "Sparse but dependable availability", columns: ["Setting", "Niche specialist approach"], rows: [
        ["Working hours", "A few fixed windows each week"],
        ["Advance window", "Longer, because callers plan ahead"],
        ["Minimum notice", "Several days for preparation"],
      ] },
      { kind: "steps", heading: "Making a rare call count", items: [
        ["Read the answers early", "Note anything you must look up in your own references."],
        ["State the limits first", "Tell the caller what cannot be judged from a conversation."],
        ["Separate fact from opinion", "Make clear which points are established practice and which are your view."],
        ["Point onward", "Name the kind of testing or professional needed next."],
      ] },
      { kind: "prose", heading: "Choosing durations", paragraphs: [
        "A 30-minute screening option lets a caller test relevance, while a 60-minute session suits a detailed review. Disable the 15-minute length if your subject cannot be handled that quickly.",
      ] },
      { kind: "prose", heading: "A hypothetical screening call", paragraphs: [
        "An exporter books a specialist in perishable packaging because a shipment arrived spoiled. Their answers name the product, the route in outline and the destination country. The specialist sees that the question is partly about packaging and partly about customs delay.",
        "In thirty minutes they explain which of the two they can speak to, list the records the exporter should gather, and say that a cause cannot be established from a description alone. The exporter now knows what to test and whom else to ask.",
      ] },
      { kind: "list", heading: "Describe your limits on the profile", intro: "A few sentences here prevent unsuitable bookings.", items: [
        "Countries or standards you know, and those you do not.",
        "Whether your experience is current or from earlier in your career.",
        "That a call is not an inspection, certificate or signed opinion.",
        "Any sector or client type you will not advise.",
      ] },
      { kind: "cards", heading: "Reaching the few people who need you", items: [
        ["Trade bodies and forums", "Share your link where your subject is already discussed, following each group’s rules."],
        ["Referrals", "Peers who get questions outside their field can pass your address on."],
        ["Your own writing", "Put the link beside articles or talks that show what you know."],
      ] },
    ],
    faqs: [
      ["Can I charge more for a rare specialty?", "You set the amount for each service, length and currency. No guidance on market rates is provided."],
      ["What if two clients in the same trade both book me?", "Treat each conversation as separate and carry nothing across. Decline where their interests directly collide."],
      ["Does BookACall certify experts?", "No. Describing yourself as an expert is your claim to support, and customers should verify what matters to them."],
      ["Can I be found by specialty?", "Public profiles are intended to be browsable. Smarter matching and recommendations are roadmap ideas."],
    ],
    related: ["/solutions/bookacall-for-professional-guidance", "/solutions/bookacall-for-advisors", "/features/booking-forms"],
  },
  "/solutions/bookacall-for-professional-services": {
    title: "BookACall for Professional Services", heading: "Consultation booking for practices and firms",
    description: "For professional service firms: firm-wide setup, practitioner calendars, client confidentiality and engagement terms.",
    lead: "Accounting, legal, architecture and similar practices share a need: paid first consultations that do not sidestep the firm’s duties.",
    sections: [
      { kind: "steps", heading: "Setting up the practice", items: [
        ["Create the firm", "Add description, branding, contact details and default currency."],
        ["Invite practitioners", "Assign roles, departments and consultation permissions."],
        ["Approve profiles if you choose", "Check qualifications and wording before publication."],
        ["Configure payment", "Collect through the firm’s eligible merchant setup."],
      ] },
      { kind: "list", heading: "Steps that remain yours", intro: "A paid booking does not complete professional onboarding.", items: [
        "Conflict checks against existing and former clients.",
        "Identity verification where your regulator expects it.",
        "An engagement letter stating what the consultation covers.",
        "Rules on advertising your services and fees.",
      ] },
      { kind: "prose", heading: "Order of events", paragraphs: [
        "Payment and confirmation happen online before you may have run any checks. Your service description and refund policy should therefore explain that the firm may cancel if it cannot act, and how the money is returned.",
      ] },
      { kind: "cards", heading: "Practice management view", items: [
        ["Upcoming consultations", "Administrators see what is booked across the firm."],
        ["Cancellation rate", "A rising figure may suggest unclear service wording."],
        ["Exports", "Send date-ranged figures to your accounts process."],
      ] },
      { kind: "table", heading: "First-meeting types a firm might list", columns: ["Practice", "Service idea", "Intake to ask"], rows: [
        ["Accounting", "Small business setup questions, 30 min", "Business form and country"],
        ["Architecture", "Early project feasibility talk, 60 min", "Site location and intended use"],
        ["Legal", "Initial discussion, 30 min", "Matter type and other parties’ names, if your conflict process needs them"],
      ] },
      { kind: "prose", heading: "Practitioner diaries", paragraphs: [
        "Each practitioner keeps their own working hours and connected calendar. Court dates, site visits and filing periods should be blocked so that public slots reflect real capacity.",
      ] },
      { kind: "prose", heading: "A hypothetical conflict found after payment", paragraphs: [
        "A visitor books an initial discussion at a two-partner practice and pays. When the form is read, the other party named turns out to be an existing client. A partner cancels promptly, explains only that the firm cannot act and arranges a full refund under the published terms. No detail about the other client is given.",
        "Writing this procedure before launch, including who may cancel and who confirms the refund went through, matters more than any setting.",
      ] },
      { kind: "table", heading: "Who handles which part", intro: "An example allocation inside a small firm.", columns: ["Task", "Owner"], rows: [
        ["Service wording and fees", "Partner responsible for the practice area"],
        ["Invitations and permissions", "Company administrator"],
        ["Reading new bookings for conflicts", "The booked practitioner or a named colleague"],
        ["Refunds and reconciliation", "Accounts"],
      ] },
      { kind: "list", heading: "Wording to include on each service", intro: "Have the firm’s own reviewer approve it.", items: [
        "That a booking does not by itself make the visitor a client of the firm.",
        "That documents should not be entered into the booking form.",
        "What the fee covers, including whether any written follow-up is part of it.",
        "How and when the fee is returned if the firm cannot act.",
        "Where urgent matters should go instead of waiting for a slot.",
      ] },
    ],
    faqs: [
      ["Can a practitioner offer calls without the rest of the firm joining?", "Company administrators control consultation permissions, so a firm can begin with one practitioner or department and invite others once its procedures have been tried."],
      ["Can different practitioners have different cancellation terms?", "Profiles show the consultant’s cancellation policy. A firm that wants one standard should agree it and check each page."],
      ["Are receipts available to clients?", "Downloadable invoices and receipts are designed. Check that their contents meet your jurisdiction’s tax and professional requirements."],
      ["Does it replace our practice management software?", "No. It covers consultation booking and payment, not matters, time recording or document files."],
      ["Can reception book for a walk-in caller?", "Staff-created bookings are not described. The caller can use the practitioner’s link."],
    ],
    related: ["/business/company-consultation-policies", "/solutions/bookacall-for-enterprises", "/payments/invoice-generation"],
  },
  "/solutions/bookacall-for-independent-professionals": {
    title: "BookACall for Independent Professionals", heading: "Your practice, your terms, no company required",
    description: "For independent professionals: running your own profile, services, payments, calendar and admin without an employer.",
    lead: "Independent consultants sit alongside companies in the platform structure. You handle your own page and also every decision a company admin would otherwise make.",
    sections: [
      { kind: "table", heading: "Your one-person checklist", columns: ["Area", "Decide"], rows: [
        ["Profile", "Public, unlisted or hidden"],
        ["Services", "Which questions you will be paid to answer"],
        ["Calendar", "Which Google or Outlook calendar to check"],
        ["Meetings", "Meet, Zoom or manual link"],
        ["Policy", "Cancellation, rescheduling and refunds"],
        ["Money", "How collection and settlement will work for you"],
      ] },
      { kind: "prose", heading: "Payments need early attention", paragraphs: [
        "Which providers can serve you depends on your country, currencies and regulatory eligibility. Automatic payouts to individuals cannot be assumed. [Placeholder: onboarding and settlement route for independent consultants].",
      ] },
      { kind: "cards", heading: "Being your own back office", items: [
        ["Time off", "Enter holidays early; nobody else will block them for you."],
        ["Daily summary", "A rundown of upcoming consultations is among the planned notices."],
        ["Bookkeeping", "Export reports regularly and keep receipts with your own records."],
        ["Disconnected calendar", "If a sync breaks, reconnect promptly so busy time is not offered."],
      ] },
      { kind: "list", heading: "Before going live", intro: "Run through a trial in your head or with a friend:", items: [
        "Open your link on a phone and read the page as a stranger would.",
        "Check that prices and lengths match each service description.",
        "Confirm the reply address you want customers to use.",
      ] },
      { kind: "prose", heading: "Protecting income-earning time", paragraphs: [
        "With nobody to cover for you, an overfull week lands entirely on you. Set a daily maximum, put buffers around calls and require enough notice to finish whatever you are delivering. If bookings cluster at awkward hours, narrow the window instead of putting up with it.",
      ] },
      { kind: "steps", heading: "A hypothetical sick day", intro: "With no colleague to step in, have the routine ready.", items: [
        ["Block the day", "Add an unavailable date so no one else can take a slot."],
        ["Check what is booked", "Look at upcoming consultations on your dashboard."],
        ["Contact each customer", "Offer another time or a refund under your own terms."],
        ["Confirm the changes", "Make sure moved bookings show the new time and refunds are recorded."],
      ] },
      { kind: "table", heading: "A short weekly routine", intro: "A quarter of an hour can keep things tidy.", columns: ["Check", "Why"], rows: [
        ["Next week’s bookings", "Prepare and spot clashes early"],
        ["Calendar connection", "A silent disconnect risks double commitments"],
        ["Pending payments and refunds", "Chase anything unresolved with the provider"],
        ["Service descriptions", "Remove wording that no longer matches what you do"],
      ] },
      { kind: "prose", heading: "Where your link earns its place", paragraphs: [
        "Without a company page behind you, the personal link is your shopfront. Add it to your website, social bios, email signature and digital business card. Fill in the profile fully: designation, expertise, languages, country and a short, factual biography. A visitor who found you through a single post needs those details to decide whether paying you makes sense.",
        "Review the profile every few months and remove services you no longer want to deliver.",
      ] },
    ],
    faqs: [
      ["Can I get help from an assistant to manage bookings?", "Delegated assistant access is not described in the design. Do not share your password; plan to handle changes yourself unless a suitable role is confirmed."],
      ["Who do my customers see as the seller?", "[Placeholder: merchant of record and invoicing arrangement for independent consultants]. It depends on the settlement model chosen."],
      ["Can I take my page offline for a holiday?", "Add the dates as unavailable, or switch visibility to hidden if you want the booking page disabled altogether."],
      ["Can I join a company later?", "A user can hold company memberships without creating a second global account."],
      ["Is there a free option?", "A limited free tier is a potential plan, with no limits or prices decided yet."],
    ],
    related: ["/solutions/bookacall-for-freelancers", "/solutions/bookacall-for-consultants", "/marketing/bookacall-for-professionals"],
  },
};

export default pages;
