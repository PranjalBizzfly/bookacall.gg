import type { PageContent } from "./types.ts";

// Solutions, routes 61-80. Source: Consultation Booking Platform SRS v1.0. Examples are illustrative.
const pages: Record<string, PageContent> = {
  "/solutions/bookacall-for-founders": {
    title: "BookACall for Founders", heading: "Turn “can I get 15 minutes?” into a booked call",
    description: "How founders can use BookACall to take paid calls from people with ideas and questions without losing build time.",
    lead: "Founders hear from aspiring founders, partners and curious followers every week. BookACall is designed to give them one link with your terms already on it.",
    sections: [
      { kind: "table", heading: "A possible founder menu", intro: "An illustrative setup; you choose names, lengths and prices yourself.", columns: ["Service", "Length", "Who books it"], rows: [
        ["Idea sanity check", "15 min", "Someone deciding whether to keep going"],
        ["Go-to-market questions", "30 min", "Early founders with a product and few users"],
        ["Founder deep dive", "60 min", "Teams facing a pivot, hire or fundraise decision"],
      ] },
      { kind: "list", heading: "Questions worth asking before the call", intro: "Custom intake answers arrive with the booking, so you can skip the first ten minutes of background.", items: [
        "What are you building, in two sentences, and for whom?",
        "Which single decision are you stuck on right now?",
        "What have you already tried, and what happened?",
        "Is anything you plan to share confidential or under an agreement elsewhere?",
      ] },
      { kind: "cards", heading: "Protecting the week you actually have", items: [
        ["One call window", "Open two afternoons rather than the whole week, so maker time stays whole."],
        ["Weekly ceiling", "A maximum number of consultations per week stops a popular post from filling your diary."],
        ["Notice period", "Require a day or more of notice so nobody books you an hour before a board meeting."],
        ["Travel and launches", "Mark unavailable dates before demo days, releases and investor trips."],
      ] },
      { kind: "prose", heading: "Where the link goes", paragraphs: [
        "Your personal booking link is meant for the places requests already come from: LinkedIn, your Instagram bio, a Linkit.gg profile, the company website or your email signature. Replying to a direct message then takes one line.",
        "If you want it only for people you choose, set the profile to unlisted and share the address privately. During a heads-down month, switch it to hidden without deleting anything.",
      ] },
      { kind: "steps", heading: "A hypothetical request, start to finish", intro: "Imagine someone messages you asking to “pick your brain” about a food delivery idea.", items: [
        ["You reply with one link", "They see your photo, introduction, the three services, each price and your cancellation terms without another message from you."],
        ["They choose and describe", "They pick the 15-minute check, select a time shown in their own timezone and write what they are unsure about."],
        ["Payment decides it", "The slot is held while they pay and becomes a confirmed booking only after the payment is verified."],
        ["You arrive informed", "The meeting link reaches you both, and their answers tell you whether the problem is demand, cost or nerve."],
        ["You close the loop", "End with one thing to test. If they want more, they return to the same link and choose a longer session."],
      ] },
      { kind: "table", heading: "Requests that should not become paid calls", intro: "A link is not the right answer to every message, so decide these in advance.", columns: ["Who is asking", "Better route"], rows: [
        ["An investor in a live round", "Your normal calendar; do not charge people you are raising from"],
        ["A job applicant", "Your hiring process, where no fee is ever involved"],
        ["An existing customer with a fault", "Product support"],
        ["A journalist or event organiser", "A direct reply or whoever handles communications"],
        ["Someone building a direct competitor", "A polite refusal"],
      ] },
    ],
    faqs: [
      ["Can I give a friend a free slot through the page?", "The flow is built around payment before confirmation, and free bookings are not described. Send friends an ordinary calendar invitation instead."],
      ["Do people need an account to book me?", "No. They enter their contact details, pay and manage the booking through a secure link."],
      ["Can calls be billed through my company?", "Company payment settings are part of the design. Which account receives the money depends on the settlement model your company and payment provider set up."],
      ["What if I raise my price later?", "Bookings already made are designed to keep the price and payment details recorded when they were placed."],
    ],
    related: ["/solutions/bookacall-for-startup-mentors", "/solutions/bookacall-for-startups", "/features/personalized-booking-links"],
  },
  "/solutions/bookacall-for-ceos": {
    title: "BookACall for CEOs", heading: "A narrow, deliberate door into a CEO’s calendar",
    description: "BookACall for chief executives: unlisted links, high-value sessions, tight limits and clear intake for rare slots.",
    lead: "For a chief executive the problem is rarely finding demand. It is deciding who gets in, how often, and with what preparation.",
    sections: [
      { kind: "cards", heading: "Choose how visible you are", items: [
        ["Unlisted", "Only people who receive the direct link can book. Suits referrals, investors’ introductions and alumni groups."],
        ["Public", "Anyone can find and book you, with price and limits acting as the filter."],
        ["Hidden", "The booking page is disabled, for quiet periods, results season or a leadership transition."],
      ] },
      { kind: "steps", heading: "Setting up a scarce-time offer", items: [
        ["Offer one or two services", "For example a 30-minute second opinion and a 60-minute executive consultation."],
        ["Price for the commitment", "Each service and length carries its own price in the currencies you enable."],
        ["Cap the volume", "Set daily and weekly maximums, perhaps two sessions in a week."],
        ["Add buffers", "Leave room before and after so a call never runs into the leadership meeting."],
        ["Connect the calendar", "Busy events from Google or Outlook are designed to block slots without exposing their details."],
      ] },
      { kind: "prose", heading: "Preparation and boundaries", paragraphs: [
        "Ask for the topic, the caller’s role and the outcome they want. A short description lets you or your office spot a sales pitch dressed as a mentoring request before the day arrives.",
        "Think about conflicts of interest before opening bookings. A paid conversation with a supplier, competitor or job candidate may be inappropriate, and your own company policies still apply. State exclusions plainly in the service description.",
        "Where an assistant runs your diary, agree who watches new booking notices and who may reschedule. [Placeholder: whether delegated assistant access will be supported].",
      ] },
      { kind: "table", heading: "Sorting who should get a slot", intro: "A hypothetical triage rule you or your office could apply to incoming requests.", columns: ["Request", "Response", "Reason"], rows: [
        ["A referred founder facing a leadership decision", "Send the unlisted link", "The topic suits one focused conversation"],
        ["A vendor asking for “advice”", "Decline", "It is a sales approach in another form"],
        ["A staff member of your own company", "Meet internally", "Charging colleagues blurs your role"],
        ["A shareholder or reporter", "Route to the proper channel", "Disclosure rules may apply"],
        ["A former colleague seeking career counsel", "Your choice", "A paid slot sets a clear limit on time"],
      ] },
      { kind: "list", heading: "Check the page before anyone sees it", intro: "A chief executive’s booking page is read as a company statement, whether you mean it to be or not.", items: [
        "Biography and designation match what your company publishes elsewhere.",
        "The service text says you speak from personal experience, if the call is not a company engagement.",
        "Topics you will not discuss are named, including unannounced plans and live negotiations.",
        "The price and where the money goes are consistent with your board or policy approvals.",
        "The cancellation wording covers a late change on your side and how the fee is returned.",
        "Someone has tried the link on a phone and read the confirmation a caller would receive.",
      ] },
    ],
    faqs: [
      ["Can I approve each request before payment is taken?", "A manual approval step for individual bookings is not described. Control access through unlisted visibility, limits and clear exclusions, and cancel with a refund where a booking should not proceed."],
      ["What does a caller see if my weeks are full?", "Only times that satisfy your availability and limits are offered, so a full week simply shows no slots in it."],
      ["Will callers see what else is in my diary?", "No. The design reads busy times only for conflict checking and never shows private event descriptions to customers."],
      ["Can I cancel when something urgent comes up?", "Rescheduling and cancellation follow the policy you publish, and refunds are tracked separately so the money side stays visible."],
    ],
    related: ["/solutions/bookacall-for-leadership-teams", "/solutions/bookacall-for-advisors", "/features/availability-management"],
  },
  "/solutions/bookacall-for-entrepreneurs": {
    title: "BookACall for Entrepreneurs", heading: "Charge for what running several things taught you",
    description: "For entrepreneurs juggling ventures: separate services per expertise area, currency pricing and multi-company membership.",
    lead: "Entrepreneurs often wear several hats at once. Your booking page can separate them so a caller picks the experience they came for.",
    sections: [
      { kind: "cards", heading: "One person, distinct services", items: [
        ["Launching in a new market", "A 60-minute session on what you would check before entering India or the UAE."],
        ["Running a lean team", "A 30-minute call on hiring order, outsourcing and tooling."],
        ["Quick gut check", "Fifteen minutes for a yes-or-no style question with context supplied in advance."],
      ] },
      { kind: "prose", heading: "When you belong to more than one company", paragraphs: [
        "The design allows one account to hold memberships in several companies, with each company controlling your visibility and permissions on its side. A personal profile can stay separate from a company profile where that matters.",
        "Decide which hat a service wears before you publish it. That choice affects whose branding the caller sees, whose payment setup applies and who can view the booking in reports.",
      ] },
      { kind: "list", heading: "Decisions before you share the link", intro: "Answer these once and the page mostly runs itself.", items: [
        "Which currencies to enable, and a hand-set price for each rather than an assumed conversion.",
        "Which of Google Meet, Zoom or a manual link your calls will use.",
        "How far ahead people may book, since your plans can change within a month.",
        "What your cancellation and refund terms say, in ordinary words.",
        "Which services to switch off during a launch instead of hiding the whole profile.",
      ] },
      { kind: "prose", heading: "A common trap", paragraphs: [
        "Offering eight services looks generous but makes visitors hesitate. Start with two or three, then use booking and popular-service figures on your dashboard to see which ones people actually choose before adding more.",
      ] },
      { kind: "table", heading: "Which hat does each service wear?", intro: "A hypothetical entrepreneur with a trading firm, a software venture and a personal reputation.", columns: ["Service", "Published under", "Sort out first"], rows: [
        ["Import and supplier questions", "Trading company profile", "That company’s fee collection and refund terms"],
        ["Building a first software product", "Software company profile", "Whether co-founders agree to the time spent"],
        ["Founder life and setbacks", "Personal profile", "Your own payment route and tax records"],
      ] },
      { kind: "steps", heading: "One calendar, several ventures", intro: "Double commitments are the main risk when each business keeps its own diary.", items: [
        ["Decide where busy time lives", "Make sure every venture’s fixed meetings appear on a calendar that is checked for conflicts."],
        ["Set one honest weekly total", "Add up the calls you can give across all roles before setting a maximum on any profile."],
        ["Ask how limits combine", "Confirm during setup whether availability and maximums apply per person or per company profile, rather than assuming."],
        ["Review after a busy month", "Compare booked topics with the ventures that need your attention, and switch off what no longer earns its place."],
      ] },
      { kind: "prose", heading: "When a venture winds down", paragraphs: [
        "Businesses get sold, paused or closed. Disable the related services first so no new calls arrive, then deal with those already booked: hold them, reschedule them or cancel and refund under your published policy. Visibility settings let you take a profile offline without deleting its history.",
      ] },
    ],
    faqs: [
      ["Can each company see the others’ bookings?", "No. Company data is designed to be isolated, so an administrator sees only what belongs to their own company."],
      ["Can I use a different link for each venture?", "Profiles and services are designed to have their own addresses. The exact pattern for several company profiles should be confirmed during setup."],
      ["Can I switch off one offer without closing the page?", "Yes. Individual services can be disabled while the rest remain bookable."],
      ["Is a price in dollars converted from my rupee price?", "Not unless you explicitly turn on conversion. Otherwise each currency shows the amount you typed."],
    ],
    related: ["/solutions/bookacall-for-founders", "/solutions/bookacall-for-business-owners", "/business/multi-company-management"],
  },
  "/solutions/bookacall-for-business-owners": {
    title: "BookACall for Business Owners", heading: "Paid consultations alongside the business you run",
    description: "How owners of established businesses can sell advice calls around opening hours, busy seasons and staff cover.",
    lead: "Owners of shops, studios, workshops and service firms are often asked how they did it. Those conversations can be scheduled around trading hours, not squeezed into them.",
    sections: [
      { kind: "table", heading: "Fitting calls around trade", intro: "A hypothetical week for an owner who works the floor on weekdays.", columns: ["Day", "Call window", "Reason"], rows: [
        ["Tuesday", "8:00 to 9:30 AM", "Before opening"],
        ["Thursday", "7:00 to 9:00 PM", "After close"],
        ["Saturday", "Unavailable", "Peak trading"],
        ["Sunday", "Unavailable", "Day off"],
      ] },
      { kind: "cards", heading: "Who tends to ask, and what to offer them", items: [
        ["Would-be owners", "A 30-minute reality check on setup effort, suppliers and early mistakes."],
        ["Owners in another city", "A 60-minute operations walkthrough covering stock, rota or customer handling."],
        ["People needing one answer", "A 15-minute call for a specific question such as choosing between two approaches."],
      ] },
      { kind: "prose", heading: "Seasons and staff cover", paragraphs: [
        "Add holidays and unavailable dates for festivals, stocktaking and your busiest weeks. A maximum advance window keeps people from reserving a slot months ahead, before you know the rota.",
        "If a manager can also take calls, a company setup lets you invite them as a team member with their own profile, services and availability.",
      ] },
      { kind: "list", heading: "Keep the advice within bounds", intro: "State these in the service description so expectations match.", items: [
        "You are sharing your own experience, not guaranteeing the caller’s results.",
        "Supplier terms and staff matters you cannot disclose are off the table.",
        "Tax, legal and licensing questions belong with a qualified professional in their location.",
      ] },
      { kind: "steps", heading: "A hypothetical call about opening a second studio", intro: "Picture a studio owner selling a 60-minute operations session to someone in another city.", items: [
        ["Read the booking", "The caller writes that they have one profitable studio and are weighing a second across town."],
        ["Jot down your own story", "Spend ten minutes recalling what actually broke when you expanded: staffing, cash timing or your own hours."],
        ["Ask before telling", "Find out who would run the first site while they set up the second."],
        ["Separate your case from theirs", "Say which lessons depended on your location, lease or trade."],
        ["Finish with their homework", "Name two figures to work out before signing anything."],
      ] },
      { kind: "table", heading: "When the day does not go to plan", intro: "Shop life interrupts, so settle your responses early.", columns: ["Situation", "What you can do"], rows: [
        ["A staff member calls in sick", "Reschedule under your policy as early as you can"],
        ["The rush runs past closing", "Move the evening window later in your availability"],
        ["The caller does not appear", "Record a no-show and apply your stated rule"],
        ["You are closing for renovation", "Add unavailable dates and handle calls already booked"],
      ] },
      { kind: "prose", heading: "Is it worth the evening?", paragraphs: [
        "Compare the fee with what the hour would otherwise cost you, including preparation, gateway charges and tax. If one session a week leaves you tired for opening time, lower the maximum. A smaller number of well-timed calls is easier to keep than an open diary you regret.",
      ] },
    ],
    faqs: [
      ["Can I take calls from my phone between customers?", "The meeting runs on Google Meet, Zoom or your own link, so a phone can work, but a shop floor rarely gives a caller the attention they paid for."],
      ["Can walk-in customers book me from a poster?", "You can print your booking link or turn it into a QR code with a tool of your choice. Visitors then pick a slot online."],
      ["Do I need a website for this?", "No. The personal link works on its own and can be printed on a card or added to a social bio."],
      ["Will payment be collected before the caller gets a slot?", "The slot is held during checkout and the booking is confirmed only once payment is verified."],
    ],
    related: ["/solutions/bookacall-for-professional-services", "/solutions/bookacall-for-entrepreneurs", "/scheduling/holiday-management"],
  },
  "/solutions/bookacall-for-consultants": {
    title: "BookACall for Consultants", heading: "Stop giving the discovery call away by accident",
    description: "BookACall for consultants: paid diagnostic sessions, scoped intake questions and scheduling around client work.",
    lead: "A consultant’s first conversation often contains real advice. A paid, clearly scoped session makes that exchange fair to both sides.",
    sections: [
      { kind: "steps", heading: "From enquiry to engagement", items: [
        ["Point enquiries to your link", "Replace the back-and-forth about times and fees with a page that states both."],
        ["Sell a diagnostic session", "A 60-minute call with a defined output, such as a prioritised list of next steps."],
        ["Prepare from the intake", "Read the problem description before you join."],
        ["Propose further work yourself", "Any larger project, its contract and invoicing remain between you and the client."],
      ] },
      { kind: "list", heading: "Intake questions that scope the work", intro: "Keep it short; long forms lose bookings.", items: [
        "What problem prompted this booking, and when did it start?",
        "Who else is involved in deciding what to do about it?",
        "What would make this hour worth it to you?",
        "Roughly how large is the team or operation affected?",
      ] },
      { kind: "cards", heading: "Pitfalls to design around", items: [
        ["Client days", "Connect your work calendar so on-site engagements block public slots automatically."],
        ["Back-to-back overload", "Buffers give you time to write notes while the conversation is fresh."],
        ["Scope creep", "Say in the description that document review before or after the call is not included, if that is your rule."],
        ["Conflicts", "Check the caller’s organisation against current clients and reschedule or cancel under your policy if needed."],
      ] },
      { kind: "table", heading: "Free enquiry or paid diagnostic?", intro: "Drawing the line in advance stops each case becoming a negotiation with yourself.", columns: ["Conversation", "Treat as", "Because"], rows: [
        ["Can you take on this kind of work?", "Free reply", "You are answering about availability, not advising"],
        ["What would you do about our problem?", "Paid session", "The answer is the product"],
        ["Review our plan before we commit", "Paid session", "Judgement and preparation are both needed"],
        ["Walk us through your proposal", "Ordinary meeting", "It is part of your sales process"],
      ] },
      { kind: "list", heading: "Close the diagnostic with something usable", intro: "In a hypothetical hour about slipping delivery dates, you might leave the client with:", items: [
        "The problem restated in one sentence they agree with.",
        "Two likely causes, labelled as working guesses rather than findings.",
        "One thing their team can check this week without you.",
        "A clear statement of what a fuller engagement would need to examine.",
        "Any written summary you promised, sent by your own email.",
      ] },
      { kind: "prose", heading: "Reading the signals afterwards", paragraphs: [
        "Your dashboard is designed to show popular services, cancellations and ratings. If callers often book the short option and run out of time, rename or lengthen it. If cancellations cluster around one service, its description may be promising something different from what you deliver.",
      ] },
      { kind: "cards", heading: "Setting the fee for a diagnostic", items: [
        ["Price the whole job", "Include reading the intake, the hour itself and any written follow-up you promise."],
        ["Keep one main offer", "A single clearly priced diagnostic is easier to choose than several near-identical ones."],
        ["Check what reaches you", "Gateway charges, booking fees, tax and the settlement model all affect the amount received."],
        ["Change it deliberately", "A new price applies to future bookings, while earlier ones keep what was recorded."],
      ] },
    ],
    faqs: [
      ["Does the booking count as an engagement contract?", "Do not rely on it for that. It records a paid consultation; your terms for liability, confidentiality and ownership belong in your own documents."],
      ["Can a client’s whole team attend?", "A booking is one-to-one by design and group payments are roadmap. Say in your description whether the person booking may bring colleagues."],
      ["Can I credit the session fee against a later project?", "That is a commercial promise you can make yourself. BookACall records the consultation payment; later invoicing of project work is outside the booking."],
      ["Can existing clients get a different price?", "A service can carry a discount or promotional price. For private rates, a separately described service shared by direct link is one approach, though the profile’s other services remain visible."],
    ],
    related: ["/solutions/bookacall-for-management-consultants", "/solutions/bookacall-for-independent-professionals", "/features/custom-intake-forms"],
  },
  "/solutions/bookacall-for-coaches": {
    title: "BookACall for Coaches", heading: "Coaching sessions that start on time and already paid",
    description: "For coaches: session lengths, reflective intake questions, client rescheduling rules and reminders that cut no-shows.",
    lead: "Coaching depends on rhythm and presence. Chasing payment or resending links gets in the way of both.",
    notice: "Multi-session packages and recurring bookings are roadmap items. At first, each session is designed to be booked and paid individually.",
    sections: [
      { kind: "cards", heading: "Shaping your session types", items: [
        ["Chemistry call", "A short 15-minute meeting for both of you to judge fit, priced as you see fit."],
        ["Check-in", "Thirty minutes for accountability between longer sessions."],
        ["Full session", "Sixty minutes with space to open a topic and close it properly."],
      ] },
      { kind: "list", heading: "Gentle questions before a session", intro: "Make answers optional where a topic may feel personal.", items: [
        "What would you like to be different by the end of our time?",
        "What happened since we last spoke that matters here?",
        "Is there anything you would rather not discuss today?",
      ] },
      { kind: "prose", heading: "Attendance and changes", paragraphs: [
        "Customers are designed to receive reminders a day, an hour and fifteen minutes before the session. Both rescheduling and cancellation follow the policy shown on your page, so decide your notice requirement before the first difficult case.",
        "A booking can be recorded as a no-show. Say in advance whether a missed session is refunded, and apply that rule evenly.",
      ] },
      { kind: "prose", heading: "Care and limits", paragraphs: [
        "Coaching is not therapy or medical treatment. Describe what you do and do not cover, and note how you would point someone to other help. Your professional and privacy obligations are yours to meet, including what you ask in a form and what you keep afterwards.",
        "Leave a buffer after emotionally demanding sessions, and set a daily maximum you can sustain.",
      ] },
      { kind: "table", heading: "Awkward moments and a stance for each", intro: "Write your answers down before they happen; these are suggestions to adapt.", columns: ["Moment", "Possible stance"], rows: [
        ["Client cancels an hour before", "Apply the published notice rule, with a named exception for emergencies"],
        ["Client joins twenty minutes late", "Finish at the booked time and say so at the start"],
        ["You are ill", "Offer a new time or a refund, whichever they prefer"],
        ["Someone books for a friend", "Ask that the person being coached enters their own details"],
        ["The topic turns out to need therapy", "Stop gently, signpost suitable help and decide about the fee"],
      ] },
      { kind: "steps", heading: "A hypothetical first month with one client", items: [
        ["Chemistry call", "The client books the short session and you both decide whether to continue."],
        ["First full session", "They book an hour and answer the questions about what they want to be different."],
        ["Agree a rhythm aloud", "You suggest meeting fortnightly; they choose and pay for each date themselves."],
        ["Midway check-in", "A 30-minute call keeps momentum without reopening the whole subject."],
        ["Look back together", "Use your consultation history to see the dates, and your own private notes for the substance."],
      ] },
      { kind: "list", heading: "Read your page as a nervous first-time client", intro: "Someone considering coaching often hesitates before paying a stranger. Check that your page answers:", items: [
        "What happens in the first ten minutes of a session?",
        "Do they need to prepare anything, or may they simply arrive?",
        "Which languages can the conversation be held in?",
        "How do they move the time if their week changes?",
        "Where do their answers go, and who is able to read them?",
        "What training or experience you describe, stated accurately as your own claim.",
      ] },
    ],
    faqs: [
      ["Where should my session notes live?", "In whatever secure system your practice uses. A dedicated notes feature is not part of the described design."],
      ["Can I ask for feedback after a sensitive session?", "A feedback request is among the planned customer messages. Whether you can turn it off per session is not described, so mention it to clients beforehand."],
      ["Can a client book the same weekly time automatically?", "Not initially. They would book each week separately until recurring bookings are built."],
      ["Do my clients need to register?", "No account is required; they manage their booking through a secure link."],
    ],
    related: ["/solutions/bookacall-for-executive-coaches", "/solutions/bookacall-for-online-coaching", "/features/booking-reminders"],
  },
  "/solutions/bookacall-for-mentors": {
    title: "BookACall for Mentors", heading: "Make room for mentees without losing your evenings",
    description: "BookACall for mentors: small recurring windows, honest expectations, mentee preparation and optional public profiles.",
    lead: "Mentoring is generous work that easily sprawls. A booking page lets you say how much you can give and stick to it.",
    sections: [
      { kind: "steps", heading: "Set a sustainable commitment", items: [
        ["Pick your monthly hours", "Work backwards from what you can give without resentment."],
        ["Translate them to limits", "Use weekly maximums and one or two short availability windows."],
        ["Choose a short default", "A 30-minute conversation usually holds one real question well."],
        ["Require notice", "A few days gives the mentee time to prepare and you time to read."],
      ] },
      { kind: "list", heading: "Ask mentees to arrive prepared", intro: "These answers turn a vague chat into a useful one.", items: [
        "Where are you now, and where are you trying to get to?",
        "What is the one question you most want my view on?",
        "What did you try after our last conversation, if we have had one?",
      ] },
      { kind: "prose", heading: "Mentoring is not managing", paragraphs: [
        "Say what you offer: perspective from your own path, not a job, an introduction or a guaranteed outcome. If a mentee is a colleague or someone you assess, consider whether a paid session is appropriate at all under your organisation’s rules.",
        "Mentees often live in other timezones. They see your openings in their local time, while you keep setting hours in yours, including across daylight saving changes.",
      ] },
      { kind: "cards", heading: "Reading the pattern over time", items: [
        ["Consultation history", "Look back at past bookings before speaking with someone again."],
        ["Feedback", "Mentees can submit a rating and comments after a session."],
      ] },
      { kind: "table", heading: "A hypothetical budget of four hours a month", intro: "Count the reading and the follow-up, not only the time on screen.", columns: ["Use", "Time", "Setting that holds it"], rows: [
        ["Four 30-minute sessions", "Two hours", "Weekly maximum of one"],
        ["Reading answers beforehand", "One hour", "A few days of minimum notice"],
        ["Short note or reflection after", "One hour", "Buffer after each call"],
      ] },
      { kind: "cards", heading: "Hard conversations mentors should expect", items: [
        ["“Can you get me in?”", "Say plainly whether you make introductions at all, so a fee is never mistaken for buying one."],
        ["The same question again", "Ask what stopped them acting last time, and consider whether another session would help yet."],
        ["Beyond your experience", "Admit it, and name the kind of person who would know instead of improvising."],
        ["Time to stop", "When a mentee no longer needs you, say so. No series has to be cancelled, because each meeting is booked separately."],
      ] },
      { kind: "prose", heading: "Charging for mentoring", paragraphs: [
        "Some mentors feel uneasy putting a price on help they once received freely. You decide the amount for each service and length. A modest fee can signal that the time matters, but it may also shut out the people you most wanted to reach, so choose knowingly and keep any free mentoring on your ordinary calendar.",
      ] },
      { kind: "prose", heading: "A hypothetical first session", paragraphs: [
        "A junior analyst books thirty minutes to ask whether to move into product work. Their intake says what they have tried and that a decision is due next month. You spend the first few minutes checking you understood, share how a similar choice went for you, and are clear that their circumstances differ. You end by agreeing two people or tasks they could explore before deciding anything.",
      ] },
    ],
    faqs: [
      ["Can I pause mentoring for a few months?", "Yes. Set your profile to hidden or disable the service, and restore it when you have room again."],
      ["What if a mentee never turns up?", "The booking can be marked as a no-show. Your published policy should already say whether the fee is returned."],
      ["Can I mentor without being listed publicly?", "Choose unlisted visibility and give the link only to the people or programme you want to support."],
      ["Is there a structured mentorship programme feature?", "Monthly mentorship subscriptions are planned for later. For now each meeting is an individual booking."],
    ],
    related: ["/solutions/bookacall-for-personal-mentorship", "/solutions/bookacall-for-career-mentors", "/solutions/bookacall-for-startup-mentors"],
  },
  "/solutions/bookacall-for-advisors": {
    title: "BookACall for Advisors", heading: "Record the ad-hoc advisory call properly",
    description: "How board and industry advisors can book, price and keep track of advisory conversations outside formal retainers.",
    lead: "Advisors are often called between meetings, with no record and no agreed fee. A booked session gives each conversation a time, a topic and a payment trail.",
    sections: [
      { kind: "table", heading: "Separating kinds of advice", intro: "Illustrative services an industry advisor might publish.", columns: ["Service", "Length", "Intake focus"], rows: [
        ["Quick sounding board", "15 min", "The decision and its deadline"],
        ["Pre-board preparation", "30 min", "Agenda item and your concern"],
        ["Sector briefing", "60 min", "Market, scope and open questions"],
      ] },
      { kind: "prose", heading: "Alongside an existing retainer", paragraphs: [
        "If you already advise a company under a written agreement, check whether extra paid calls fit inside it. BookACall is not designed to track retainer hours or equity arrangements; it handles individual bookings.",
        "For one-off requests from outside that relationship, your link states the fee up front, which spares you an awkward negotiation with a friendly contact.",
      ] },
      { kind: "list", heading: "Risk checks that belong to you", intro: "Review these before accepting bookings from strangers.", items: [
        "Whether a caller’s company competes with one you already advise.",
        "What you may not repeat because of confidentiality or inside information.",
        "Whether your field requires registration or disclosures before giving paid advice.",
        "How your description limits the scope of what a single call can cover.",
      ] },
      { kind: "cards", heading: "Records you can return to", items: [
        ["Booking reference", "Each booking gets a unique reference for your own notes."],
        ["Receipts and invoices", "Downloadable documents are part of the payment design."],
        ["Report exports", "Date-filtered figures can be exported as CSV, Excel or PDF."],
      ] },
      { kind: "steps", heading: "A hypothetical pre-board call", intro: "A managing director books 30 minutes two days before a board meeting.", items: [
        ["The booking states the item", "Intake says the board will be asked to approve entering a new region, and names the director’s main worry."],
        ["You screen it", "Confirm you have no tie to a competitor or counterparty that would make advising improper."],
        ["You test the argument", "Ask what the board would need to see to reject the proposal."],
        ["You mark the limits", "Say which points rest on your sector experience and which need legal or financial review."],
        ["You file your own record", "Note the booking reference beside whatever your advisory practice requires you to keep."],
      ] },
      { kind: "table", heading: "Retainer, equity or booking?", intro: "Different arrangements suit different relationships.", columns: ["Relationship", "Where it usually belongs"], rows: [
        ["Ongoing role with agreed meetings", "Your written advisory agreement"],
        ["Shares or options for advice", "A formal contract reviewed by counsel"],
        ["A single question from a new contact", "A paid booking through your link"],
        ["A follow-up your agreement already covers", "A normal calendar invitation, with no fee"],
      ] },
      { kind: "prose", heading: "Choosing who can reach you", paragraphs: [
        "An advisor’s name often travels through introductions, so unlisted visibility can fit well: the contact who recommends you passes on the link. A public profile brings strangers who need more screening. Hiding the profile suits periods when a transaction or board matter makes any outside advice unwise, and it leaves your services intact for later.",
        "Review the choice whenever you take on a new advisory seat.",
      ] },
    ],
    faqs: [
      ["Can the company, not an individual, pay for the call?", "Checkout is designed for the person booking. Invoice-term billing is not described, so check whether the downloadable receipt meets the company’s needs."],
      ["Can I set a higher fee for urgent requests?", "You could publish a separate service for them with its own price. Remember that your availability rules still decide which times appear."],
      ["Can I choose the meeting tool a client’s policy allows?", "You can use Google Meet, Zoom or a manual link of your own, which helps when an organisation restricts tools."],
      ["Is a recording or transcript produced?", "No. Transcription is a roadmap idea that would require consent; nothing of the kind is part of the initial design."],
    ],
    related: ["/solutions/bookacall-for-ceos", "/solutions/bookacall-for-financial-advisors", "/features/consultation-history"],
  },
  "/solutions/bookacall-for-leadership-teams": {
    title: "BookACall for Leadership Teams", heading: "Each leader’s expertise, under one company roof",
    description: "Set up BookACall for a leadership team: individual profiles, a company page, shared policy and permission-aware reports.",
    lead: "A leadership team gets requests aimed at different people for different reasons. Visitors should reach the right one, and the company should still see the whole picture.",
    sections: [
      { kind: "table", heading: "Who offers what", intro: "A hypothetical split that avoids five people selling the same “strategy chat”.", columns: ["Leader", "Distinct service"], rows: [
        ["Managing director", "Executive consultation"],
        ["Technology head", "Architecture review conversation"],
        ["Marketing head", "Positioning session"],
        ["Finance head", "Operating model discussion"],
      ] },
      { kind: "steps", heading: "Rolling it out", items: [
        ["Create the company", "Add logo, colours, default currency and timezone."],
        ["Invite each leader", "They accept, activate an account and build their own profile."],
        ["Agree the shared rules", "Decide visibility, cancellation terms and where money is collected."],
        ["Let individuals set time", "Each person controls working hours, buffers and limits."],
        ["Review together", "Company views show bookings, revenue and popular services."],
      ] },
      { kind: "prose", heading: "Things the team should settle first", paragraphs: [
        "Price differences between colleagues are visible to customers, so agree whether they are intentional. Decide too whether income from a leader’s call belongs to the company, and put that in your own internal policy rather than assuming the software will settle it.",
        "Profile approval can be switched on if enabled for the company, letting an administrator check biographies and service descriptions before they go live.",
      ] },
      { kind: "cards", heading: "Calendars at leadership level", items: [
        ["Shared fixtures", "Board meetings and quarterly reviews affect everyone, so ask each leader to block them or keep them on a synced calendar."],
        ["Uneven demand", "One well-known person may fill up first. Give them a lower weekly maximum and describe what colleagues can answer instead."],
        ["Stepping down", "Decide who disables a departing leader’s services and what happens to calls already booked with them."],
      ] },
      { kind: "list", heading: "A one-page agreement to write before launch", intro: "Get the team to sign off these points in a single meeting.", items: [
        "The topics each leader will take, and which of them go to a colleague.",
        "Topics nobody discusses, such as unannounced plans, personnel matters and client names.",
        "A shared wording for cancellation, rescheduling and refunds.",
        "How many hours a month the team as a whole may give to paid calls.",
        "Who reviews new service descriptions and how often old ones are checked.",
        "What happens to fees, and how that is recorded in your accounts.",
      ] },
      { kind: "prose", heading: "A hypothetical misdirected booking", paragraphs: [
        "A visitor books the marketing head but describes a systems architecture problem. Multi-host calls are not part of the design, so the practical choices are to hold the session within marketing scope, or to cancel with a refund and point the visitor to the technology head’s link. Clear one-line descriptions on the company page make this rarer.",
        "Decide in advance who may make that call: the leader booked, or an administrator watching company bookings.",
      ] },
      { kind: "table", heading: "Reading the first quarter together", intro: "Bring these company figures to a leadership meeting and discuss causes before acting.", columns: ["Figure", "What it might prompt"], rows: [
        ["Bookings by consultant", "Rebalancing windows or adding another leader"],
        ["Cancellation rate", "Clearer service wording or steadier availability"],
        ["Popular services", "Retiring offers that duplicate each other"],
        ["Payment status", "Following up failed or pending items with finance"],
      ] },
    ],
    faqs: [
      ["Can a booking be handed from one leader to another?", "Reassigning a paid booking is not described. Cancel under your policy and invite the visitor to book the right person."],
      ["Do all leaders need the same meeting tool?", "No. Each consultant can choose Google Meet, Zoom or a manual link."],
      ["Can one leader stay hidden while others are public?", "Yes. Visibility is set per profile, so a colleague on leave or under restrictions can be switched off alone."],
      ["Can a visitor book two leaders in one meeting?", "Multi-host booking is not described in the design. Each booking is with one consultant."],
    ],
    related: ["/business/team-management", "/business/company-booking-pages", "/solutions/bookacall-for-ceos"],
  },
  "/solutions/bookacall-for-employees": {
    title: "BookACall for Employees", heading: "Your own consultation profile at work, with clear rules",
    description: "For staff members: joining a company on BookACall, building a profile, permissions and keeping day-job time safe.",
    lead: "Specialists below leadership level hold knowledge people want too. If your company enables consultations for you, you get your own profile and link.",
    sections: [
      { kind: "steps", heading: "How you would join", items: [
        ["Receive an invitation", "A company administrator invites you by email and assigns a role and department."],
        ["Activate your account", "Accept the invitation and sign in."],
        ["Build your profile", "Add photo, biography, expertise and languages."],
        ["Wait for enablement", "Consultation permission, and approval if used, determine when you can take bookings."],
      ] },
      { kind: "list", heading: "Ask your employer before publishing", intro: "The platform can record permissions, but these answers come from your company.", items: [
        "May calls happen during working hours, and how many per week?",
        "Who receives the fee, and how is any share handled?",
        "Which topics, clients or products must you never discuss?",
        "What happens to your profile if you change team or leave?",
      ] },
      { kind: "cards", heading: "Keeping your day job intact", items: [
        ["Narrow windows", "Open one lunch-adjacent or end-of-day block instead of all day."],
        ["Calendar conflicts", "Sync your work calendar so sprint reviews and shifts are never offered."],
        ["Daily maximum", "Limit yourself to one consultation a day while you learn the pace."],
        ["Lunch breaks", "Mark them so a slot cannot land in the middle."],
      ] },
      { kind: "prose", heading: "A first service that works", paragraphs: [
        "Start with a 30-minute session on one thing you do weekly and can explain without preparation, for example setting up a reporting process or reviewing a support workflow. A narrow title attracts the right caller and keeps you from improvising answers outside your role.",
      ] },
      { kind: "table", heading: "A hypothetical first booking", intro: "A payroll specialist offers “month-end process questions” after the company enables her profile.", columns: ["When", "What happens", "Her part"], rows: [
        ["Booking confirmed", "Both sides receive the details and meeting link", "Read the topic and check it is within scope"],
        ["A day before", "Reminders are due", "Prepare a generic example with no company data"],
        ["During the call", "She shares how she approaches reconciliation", "Decline anything about her employer’s figures"],
        ["Afterwards", "A feedback request goes to the caller", "Tell her manager if the policy asks for it"],
      ] },
      { kind: "cards", heading: "If something feels wrong", items: [
        ["Caller is a client of your employer", "Stop short of advising and raise it with your manager or administrator."],
        ["A recruiter in disguise", "You need not continue a conversation that is not what was booked."],
        ["Calls creeping into core work", "Lower your daily maximum or hide your profile for a while."],
        ["Pressure to open slots", "Ask for the expectation in writing so you can plan around it."],
      ] },
      { kind: "prose", heading: "Questions you may not be able to answer", paragraphs: [
        "Callers sometimes drift from your skill into your company’s plans. A prepared line helps: “I can talk about how this is generally done, but not about what we are doing.” Putting that limit in the service description means the caller has read it before paying.",
      ] },
      { kind: "list", heading: "Checks before you switch your page on", intro: "A few minutes here avoids an awkward first week.", items: [
        "Your manager knows which windows you have opened.",
        "Your biography mentions no confidential project or customer.",
        "The currency and price match what your company agreed.",
      ] },
    ],
    faqs: [
      ["Can I decline to take part at all?", "That is between you and your employer. Technically, a profile can be hidden so that it receives no bookings."],
      ["Do I need Zoom of my own?", "To have Zoom meetings generated you would connect a Zoom account. Google Meet or a manual link are the other options."],
      ["Can my administrator see my bookings?", "Company administrators can view bookings and payment reports for their own company, within their permissions."],
      ["Can I also consult independently?", "The design separates a personal profile from company profiles where needed. Whether you may do so depends on your employment terms."],
    ],
    related: ["/business/employee-invitations", "/business/employee-consultation-permissions", "/solutions/bookacall-for-leadership-teams"],
  },
  "/solutions/bookacall-for-freelancers": {
    title: "BookACall for Freelancers", heading: "Bill for the call that used to be “just a quick one”",
    description: "BookACall for freelancers: paid review calls, deadline-proof availability, overseas clients and fee transparency.",
    lead: "Freelancers lose hours to unpaid chats between deliveries. A short paid option gives clients help and gives you something to point to.",
    sections: [
      { kind: "cards", heading: "Services that suit solo work", items: [
        ["Portfolio or draft review", "Thirty minutes of feedback on work the client already has."],
        ["Handover walkthrough", "A call explaining how to maintain what you delivered."],
        ["Second opinion", "Fifteen minutes on a quote, plan or approach before they commit elsewhere."],
      ] },
      { kind: "prose", heading: "Deadlines come first", paragraphs: [
        "Your income depends on delivery, so treat call time as the smaller slice. Mark crunch days unavailable as soon as a project is confirmed, and use a maximum advance window of a few weeks so distant bookings do not collide with work you have not won yet.",
        "A minimum notice period also stops a surprise booking from breaking a focused day.",
      ] },
      { kind: "table", heading: "Clients abroad", intro: "What the design handles and what stays your job.", columns: ["Matter", "Handled by"], rows: [
        ["Showing slots in the client’s timezone", "Platform"],
        ["Setting INR, AED or USD amounts", "You"],
        ["Whether a currency can be collected", "Your eligible payment setup"],
        ["Declaring income and tax", "You"],
      ] },
      { kind: "list", heading: "Avoid these mistakes", intro: "Small wording choices prevent most disputes.", items: [
        "Do not imply that a call includes revisions or deliverables.",
        "State whether you will look at files sent beforehand and how clients should send them.",
        "Check how gateway fees and booking fees affect what you actually receive.",
      ] },
      { kind: "steps", heading: "Turning a “quick question” into a booking", intro: "A hypothetical past client messages a web freelancer about a site built last year.", items: [
        ["Check what you owe them", "If the question falls under warranty or an agreed support term, answer it without a fee."],
        ["Otherwise, offer the slot", "Reply that you would be glad to look at it in a 30-minute session and send the link."],
        ["Let intake do the digging", "They describe the symptom and what changed since handover."],
        ["Deliver only the call", "Explain the likely cause and say whether fixing it is a separate job."],
        ["Quote outside the platform", "Any follow-on work goes through your usual proposal and invoice."],
      ] },
      { kind: "table", heading: "Free, paid or refused", columns: ["Request", "Suggested handling"], rows: [
        ["Clarifying a line on your invoice", "Free"],
        ["Advice on a redesign someone else will build", "Paid session"],
        ["Review of another freelancer’s work", "Paid, with your limits stated"],
        ["Work for a rival of a current exclusive client", "Check the contract before accepting"],
      ] },
      { kind: "prose", heading: "Wording that avoids offending clients", paragraphs: [
        "Introducing a fee can feel awkward. Present it as an extra option rather than a new barrier: project questions stay as they were, and the booking link is for advice beyond the project. Say this once on your service page and you will not need to explain it in every thread.",
      ] },
      { kind: "cards", heading: "Where to put your link", items: [
        ["Project handover note", "Clients see it at the moment they start looking after the work themselves."],
        ["Email signature", "Every thread carries the option without you raising it."],
        ["Portfolio site", "Visitors who are not ready to commission a project can still ask a question."],
      ] },
    ],
    faqs: [
      ["Can I send a receipt for the client’s expenses?", "Downloadable invoices and receipts are part of the payment design. Confirm that their contents satisfy the rules where you work."],
      ["What if a client pays and then wants to move the call?", "They can use their secure link to reschedule within your policy, and the new time is checked against your availability."],
      ["Is money paid straight into my own bank account?", "Not necessarily. Direct payouts to individuals require provider approval and onboarding; early setups may collect through a company or central merchant account."],
      ["Can I offer a launch discount?", "Discounts and promotional prices are part of the pricing configuration for each service and duration."],
    ],
    related: ["/solutions/bookacall-for-independent-professionals", "/solutions/bookacall-for-design-consultants", "/features/multiple-currency-support"],
  },
  "/solutions/bookacall-for-agencies": {
    title: "BookACall for Agencies", heading: "Sell specialist time without muddling account work",
    description: "How agencies can offer paid audits and expert calls across a team, with company branding, roles and central reporting.",
    lead: "An agency has many specialists and one reputation. Paid expert calls need consistent presentation and a clear line from retained client work.",
    sections: [
      { kind: "cards", heading: "Offers that are not free pitches", items: [
        ["Channel audit call", "A named specialist talks through findings in 60 minutes."],
        ["Brief clinic", "Thirty minutes helping a prospect write a usable brief."],
        ["Ask the specialist", "A 15-minute slot for one focused technical or creative question."],
      ] },
      { kind: "prose", heading: "Consistency across people", paragraphs: [
        "Company branding, a company page and shared settings are meant to keep profiles looking like one firm. Write a house style for service names and cancellation wording, so a visitor comparing two strategists is not comparing two different rulebooks.",
        "Departments can be assigned at invitation, which helps when design, media and development teams want to be reviewed separately.",
      ] },
      { kind: "steps", heading: "Handling a booked prospect", items: [
        ["Booking arrives", "The chosen specialist receives the customer details and topic."],
        ["Check for conflicts", "Confirm the prospect does not compete with a retained client."],
        ["Run the call", "Stick to the published scope."],
        ["Follow up yourselves", "Proposals and contracts happen in your usual tools."],
      ] },
      { kind: "list", heading: "Watch these points", intro: "Agency-specific traps to resolve early.", items: [
        "Billable hour targets that quietly discourage staff from opening any slots.",
        "A departing employee whose profile link is still on old proposals.",
        "Client confidentiality when specialists cite examples from memory.",
      ] },
      { kind: "prose", heading: "Setting availability for billable people", paragraphs: [
        "Specialists with client deadlines need small, predictable windows, such as one afternoon a week with a cap of two calls. Review those windows when a large account starts or a pitch is due. If someone is fully committed, disable their service for the period so prospects are not offered a time that will later be moved.",
      ] },
      { kind: "table", heading: "Who does what inside the agency", intro: "A hypothetical division of duties; adjust it to your size.", columns: ["Role", "Responsibility"], rows: [
        ["Company administrator", "Invitations, permissions, branding and payment settings"],
        ["Department lead", "Agrees which services the team offers"],
        ["Specialist", "Keeps availability current and runs the calls"],
        ["Finance", "Reconciles exports with received money"],
        ["Account director", "Flags prospects who clash with retained clients"],
      ] },
      { kind: "list", heading: "Offboarding a specialist", intro: "Do these before their last day, so no caller is left waiting.", items: [
        "Disable their services to stop new bookings.",
        "List the calls already booked and offer a new time with a colleague or a refund.",
        "Replace their link in proposals, signatures and the website.",
        "Confirm what access to customer details they should no longer have.",
        "Export the reports you need for your own records.",
      ] },
      { kind: "prose", heading: "A hypothetical audit call", paragraphs: [
        "A retailer books the search specialist for an hour and supplies their site address and main worry. The specialist spends the notice period looking over public pages only, then talks through three observations, what each would need to confirm and which are worth doing without any agency.",
        "If the retailer asks for ongoing help, the specialist hands them to the account team. Keeping that handoff outside the call protects the sense that the fee bought honest advice, not a pitch.",
      ] },
      { kind: "table", heading: "Settling the money internally", columns: ["Question", "Write down"], rows: [
        ["Who collects the fee?", "The company merchant setup or approved alternative"],
        ["Does it count towards billable targets?", "Your own billable hours rule"],
        ["Who approves a refund?", "A named role, not whoever answers first"],
      ] },
    ],
    faqs: [
      ["Can we review a specialist’s page before it goes live?", "Profile approval can be enabled so that an administrator accepts or rejects consultant profiles."],
      ["Can the paid call button go on staff email signatures?", "A consultation button is a planned SigChanger.com integration, with the specialist’s own booking link behind it."],
      ["Can retained clients book through the same links?", "They can, but they would be asked to pay like anyone else. Keep included meetings on your normal calendar invitations."],
      ["Can the finance lead see revenue for the whole agency?", "Company-level payment reports are designed for administrators with permission, with exports for date ranges."],
    ],
    related: ["/business/company-branding", "/business/team-consultation-services", "/solutions/bookacall-for-marketing-consultants"],
  },
  "/solutions/bookacall-for-startups": {
    title: "BookACall for Startups", heading: "Let a small team share the questions it receives",
    description: "BookACall for startup teams: spread inbound calls across founders and hires, protect build weeks and learn from demand.",
    lead: "In a young company the founder usually answers everything. A shared setup can route different requests to the person best placed to take them.",
    sections: [
      { kind: "table", heading: "Splitting the load", intro: "An example for a three-person team; roles are hypothetical.", columns: ["Person", "Takes", "Weekly cap idea"], rows: [
        ["Founder", "Vision and partnership talks", "Two"],
        ["Technical co-founder", "Integration and architecture questions", "One"],
        ["First marketing hire", "Community and launch advice", "Three"],
      ] },
      { kind: "cards", heading: "Settings that follow startup life", items: [
        ["Release weeks", "Block dates around launches before customers can claim them."],
        ["Short booking window", "Priorities shift quickly, so open only the next couple of weeks."],
        ["Switchable services", "Disable an offer when its owner is overloaded and restore it later."],
        ["Company membership", "Add new hires by invitation as the team grows."],
      ] },
      { kind: "prose", heading: "Calls as a learning source", paragraphs: [
        "The intake topic shows what outsiders think you know. If the same question keeps arriving, it may deserve a public article, or it may point at demand your product could meet. Review booked topics monthly rather than relying on memory.",
        "Be wary of treating paying callers as a sample of your market. People who buy a founder’s time are not necessarily the people who would buy your product.",
      ] },
      { kind: "prose", heading: "Money and company policy", paragraphs: [
        "Decide early whether consultation fees are company revenue. Record that decision with your co-founders, and ask your accountant how to treat it. The platform is designed to report amounts; it does not decide ownership.",
      ] },
      { kind: "steps", heading: "Setting it up in one afternoon’s worth of decisions", intro: "The platform is still in development; this is the intended order of work.", items: [
        ["Name an owner", "One person acts as company administrator and looks after settings."],
        ["Invite the people who get asked", "Start with the two or three who already receive requests, not the whole team."],
        ["Write one service each", "A narrow title per person shows visitors where to go."],
        ["Agree one cancellation policy", "Similar terms across colleagues avoid confusion."],
        ["Test a booking path", "Check profile, time display, payment step and confirmation wording before sharing links."],
      ] },
      { kind: "table", heading: "Signals to review each month", intro: "Small numbers can mislead, so read them as prompts for discussion.", columns: ["Signal", "Question to ask"], rows: [
        ["One person gets most bookings", "Can a colleague answer part of that demand?"],
        ["Frequent cancellations", "Are windows being opened that the team cannot keep?"],
        ["A service nobody books", "Is the title unclear, or is there no demand?"],
        ["Calls clashing with releases", "Are launch dates being blocked early enough?"],
      ] },
      { kind: "prose", heading: "A hypothetical launch week clash", paragraphs: [
        "The technical co-founder has a paid call on the afternoon a release slips. Had release dates been blocked, the slot would never have appeared. Once it is booked, the choices are to keep it, or to move it early with an apology under the published policy. Handing it silently to a colleague is poor practice, since the caller chose a particular person.",
      ] },
    ],
    faqs: [
      ["Should investors or advisors be added as team members?", "Only if they should appear under your company and an administrator should see their company bookings. Otherwise they can keep independent profiles."],
      ["Do we need a company setup for two people?", "No minimum is described. A company adds shared branding, invitations and combined reporting, which two separate profiles would not give you."],
      ["Is this a replacement for our sales demo scheduler?", "It is built around paid consultations. Free sales demos are not the purpose described, so keep your existing process for those."],
      ["Can our website show a booking button?", "Direct links come first, with an embeddable widget and API access planned in the ecosystem integration phase."],
    ],
    related: ["/solutions/bookacall-for-founders", "/solutions/bookacall-for-startup-mentors", "/business/team-availability-management"],
  },
  "/solutions/bookacall-for-enterprises": {
    title: "BookACall for Enterprises", heading: "Consultation booking for large, structured organisations",
    description: "What enterprises should evaluate: tenant isolation, roles, departments, audit logging and which controls are roadmap.",
    lead: "Large organisations care less about a pretty link than about who can see what, who approved it and how it can be audited.",
    notice: "SSO, custom domains, centralised billing, department-level permissions, advanced analytics and enterprise audit reports are roadmap items, not initial capabilities.",
    sections: [
      { kind: "list", heading: "Designed into the foundation", intro: "These are architectural requirements to verify during evaluation.", items: [
        "Each company has an isolated environment, enforced in the backend rather than by hiding rows in a screen.",
        "Role-based access control separates company administrators from consultants.",
        "Important administrative actions are logged.",
        "Card numbers and CVV codes are never stored by the platform.",
        "Administrators are required to use multi-factor authentication.",
      ] },
      { kind: "table", heading: "Now versus later", columns: ["Need", "Status in the design"], rows: [
        ["Invitations, roles and departments", "Initial scope"],
        ["Company reports with CSV, Excel and PDF export", "Initial scope"],
        ["API and webhooks", "Planned ecosystem phase"],
        ["Single sign-on", "Roadmap"],
        ["Company domain for booking pages", "Roadmap"],
      ] },
      { kind: "steps", heading: "A cautious evaluation path", items: [
        ["List your constraints", "Identity, data residency, procurement and approved meeting tools."],
        ["Pilot one department", "Choose a small group with real inbound requests."],
        ["Test the edges", "Offboarding, refunds, a disconnected calendar and cross-company access."],
        ["Review open items", "Compare roadmap gaps against what you cannot do without."],
      ] },
      { kind: "prose", heading: "Compliance and contracts", paragraphs: [
        "No certification or regulatory attestation is claimed. [Placeholder: security documentation, data processing terms and hosting regions]. Your legal and security teams should assess these before any staff or customer data is entered.",
      ] },
      { kind: "cards", heading: "Session types inside a large organisation", items: [
        ["Specialist hour", "A senior practitioner offers external callers a 60-minute discussion within an approved topic list."],
        ["Partner question", "A 30-minute slot for resellers or customers who need product-adjacent guidance beyond routine support."],
        ["Approval gate", "Where profile approval is enabled, nothing is published until an administrator has reviewed it."],
      ] },
      { kind: "table", heading: "Questions each internal reviewer will bring", intro: "Gathering them early shortens an evaluation.", columns: ["Reviewer", "Likely question"], rows: [
        ["Security", "How are tokens encrypted and sessions expired?"],
        ["Privacy", "Which customer fields are collected, and who can read them?"],
        ["Finance", "Which merchant account collects, and how are refunds reconciled?"],
        ["HR", "Who may be enabled to consult, and on whose time?"],
        ["Communications", "Who approves biographies and service wording?"],
        ["IT", "Which calendar and meeting tools can be connected under current policy?"],
      ] },
      { kind: "prose", heading: "A hypothetical pilot failure worth rehearsing", paragraphs: [
        "A consultant’s calendar connection is revoked by an IT policy change midway through the pilot. Find out who is alerted, whether slots could be offered against busy time that is no longer visible, and how quickly services can be disabled. Then repeat the exercise for a payment that succeeds while meeting creation fails: the booking is designed to remain confirmed while the system retries.",
      ] },
      { kind: "list", heading: "Evidence to collect during a pilot", intro: "Decide beforehand what would make you proceed, pause or stop.", items: [
        "Whether a company administrator was ever able to see another company’s records.",
        "How long offboarding one participant took, including their upcoming bookings.",
        "Whether exports matched the payment provider’s own statements.",
        "Which approvals were handled outside the platform and by whom.",
        "What participants found unclear when setting availability.",
      ] },
    ],
    faqs: [
      ["Can department heads see only their own department?", "Departments can be assigned at invitation, but department-level permissions are a roadmap item. Plan on company-level access at first."],
      ["Is there an API for our identity or HR systems?", "API access with user synchronisation is part of the design and planned for the ecosystem phase. It is not a substitute for single sign-on."],
      ["Can we run several subsidiaries?", "Multiple companies can be managed independently, and a person may hold memberships in more than one."],
      ["Is there an enterprise price?", "[Placeholder: enterprise pricing and terms]. Nothing has been set, and plan prices are meant to be configurable."],
    ],
    related: ["/business/enterprise-consultation-management", "/trust-and-support/security-overview", "/business/role-based-access-control"],
  },
  "/solutions/bookacall-for-marketing-consultants": {
    title: "BookACall for Marketing Consultants", heading: "Audit calls, campaign reviews and honest expectations",
    description: "For marketing consultants: sell audit and positioning sessions, collect channel data up front and avoid result promises.",
    lead: "Marketing advice is only as good as what you know beforehand. Your intake form can gather the context that usually eats half the call.",
    sections: [
      { kind: "table", heading: "Session types by question", columns: ["Client asks", "Offer", "Length"], rows: [
        ["“Why is nobody converting?”", "Landing page and funnel review", "30 min"],
        ["“Who are we for?”", "Positioning session", "60 min"],
        ["“Is this ad copy alright?”", "Creative quick check", "15 min"],
      ] },
      { kind: "list", heading: "What to collect when they book", intro: "Ask for links and descriptions, never account passwords.", items: [
        "Website or campaign link to be reviewed.",
        "Main audience, in the client’s own words.",
        "Channels currently in use and which one worries them.",
        "The goal for the next quarter and how they measure it.",
      ] },
      { kind: "prose", heading: "Scheduling around campaigns", paragraphs: [
        "Launch days and month-end reporting are predictable crunch points. Add them as unavailable dates in advance. Clients with time-sensitive campaigns will want short notice, so choose a minimum you can honour for your longest review as well as your quick check.",
        "Buffers matter here: a review usually leaves you with notes you promised to send.",
      ] },
      { kind: "cards", heading: "Pitfalls specific to marketing", items: [
        ["Promised outcomes", "Describe the review you will do, not the leads or sales it will produce."],
        ["Unpaid homework", "Say how much pre-call analysis the fee covers."],
        ["Shared access", "Request read-only views through the client’s own tools if you need data."],
      ] },
      { kind: "steps", heading: "Shape of a 30-minute review", items: [
        ["Restate the goal", "Check that the number the client cares about has not changed since booking."],
        ["Walk the journey", "Follow the path from advert or search result to the action you want visitors to take."],
        ["Rank three fixes", "Order them by effort so the client knows where to begin."],
        ["Name what you could not see", "Say which conclusions would need analytics access or testing."],
      ] },
      { kind: "prose", heading: "A hypothetical funnel review", paragraphs: [
        "A client selling online courses books because visitors reach the checkout and leave. Their intake gives the page link, the audience and the one channel they pay for. Beforehand you walk the path on a phone and note where the price first appears and how many fields the form asks for.",
        "On the call you separate what you observed from what you suspect. A confusing button label is an observation; the claim that it is costing sales is a hypothesis the client would need to test with their own data.",
      ] },
      { kind: "table", heading: "Requests to redirect", intro: "Some bookings ask for more than a session can responsibly give.", columns: ["Client wants", "Say"], rows: [
        ["Your agency to run their ads", "That is a separate engagement"],
        ["A guaranteed cost per lead", "No call can promise that"],
        ["A full brand identity", "A session can shape the brief only"],
        ["Ways around platform advertising rules", "You will not help with this"],
      ] },
      { kind: "list", heading: "Send-after checklist", intro: "If your description promises notes, make them quick to produce.", items: [
        "The three ranked changes, each in a single sentence.",
        "What the client should measure before and after trying one.",
        "Anything you could not assess and why.",
        "A reminder that further work would be agreed separately.",
      ] },
    ],
    faqs: [
      ["Can I offer an introductory price on audits?", "A service can carry a discount or promotional price. State what the shorter or cheaper version leaves out."],
      ["How do I see which offer people choose?", "Popular services are among the planned dashboard figures, alongside bookings, cancellations and revenue."],
      ["Can my agency and I have separate offers?", "A personal profile can stay separate from a company profile, subject to what your agency allows."],
      ["Where should the booking link live?", "Alongside your case write-ups, social bios and email signature, where readers already decide whether to ask you something."],
    ],
    related: ["/solutions/bookacall-for-sales-consultants", "/solutions/bookacall-for-agencies", "/features/consultation-questionnaires"],
  },
  "/solutions/bookacall-for-business-strategists": {
    title: "BookACall for Business Strategists", heading: "Give a strategy question the hour it deserves",
    description: "BookACall for strategists: decision-focused sessions, deeper pre-call briefs, thinking buffers and premium pricing.",
    lead: "Strategy work rarely fits a rushed slot. The setup should favour preparation, uninterrupted time and a clear decision to examine.",
    sections: [
      { kind: "prose", heading: "Sell a decision, not a topic", paragraphs: [
        "“Growth strategy” invites a wandering hour. “Should we open a second location or deepen the first?” gives both sides something to finish. Word your service descriptions so the customer arrives with one such question.",
        "A 60-minute session is the natural main offer. A 15-minute slot may help someone confirm fit, but is seldom long enough for analysis.",
      ] },
      { kind: "list", heading: "A pre-call brief in four prompts", intro: "Ask these through the questionnaire at booking.", items: [
        "State the decision and the date by which it must be made.",
        "Describe the two or three options already on the table.",
        "Name the constraint that matters most: cash, people or time.",
        "Say who will act on the conclusion.",
      ] },
      { kind: "cards", heading: "Calendar rules for deep work", items: [
        ["Long buffers", "Keep preparation time before and writing time after each session."],
        ["One per day", "A daily maximum protects the quality of your attention."],
        ["Generous notice", "Several days lets you read the brief and look into the sector."],
        ["Slot intervals", "Offer a few well-spaced start times instead of every quarter hour."],
      ] },
      { kind: "steps", heading: "Pricing the session", items: [
        ["Count the full effort", "Include reading and follow-up, not only the call."],
        ["Set each currency by hand", "Choose amounts that make sense in each market."],
        ["Write the refund terms", "Cover cancellations made after you have already prepared."],
      ] },
      { kind: "table", heading: "A hypothetical hour on one decision", intro: "The question: open a second location, or deepen the first?", columns: ["Phase", "What you do"], rows: [
        ["Frame", "Confirm the decision date and who has the final say"],
        ["Constraint", "Establish whether cash, people or time runs out first"],
        ["Options", "Ask what would have to be true for each to succeed"],
        ["Challenge", "Argue the case against the option they clearly prefer"],
        ["Close", "Agree the evidence to gather before committing"],
      ] },
      { kind: "list", heading: "When the brief is not what it seems", intro: "Decide how you will respond to these before one lands.", items: [
        "The decision has already been made and the client wants endorsement: say what you would still question.",
        "The brief is empty: use your notice period to send a short request by email for the missing facts.",
        "The matter turns on legal or tax detail: name the specialist needed and keep to strategy.",
        "Two founders disagree: be clear you advise the person who booked, not arbitrate between them.",
      ] },
      { kind: "prose", heading: "Describing the offer on your page", paragraphs: [
        "A good service description tells the buyer what they leave with. For instance: one decision examined, the strongest case against your preferred route, and a list of unknowns to resolve. State whether any written note follows and what is excluded, such as market research or financial modelling. Clear exclusions protect a premium price better than grand wording does.",
        "Confidentiality deserves a sentence too: say what you will and will not agree to, and handle any signed agreement outside the booking.",
      ] },
    ],
    faqs: [
      ["Can I send a framework or reading before the session?", "You can use the contact details from the booking to send it yourself. Sharing documents inside the platform is not described."],
      ["What if the client needs more than one hour?", "They can book another session. Multiple-session packages are on the roadmap rather than in the first release."],
      ["Can I require payment before reading the brief?", "That is the designed order: the booking is confirmed after verified payment, with the details attached."],
      ["Can two co-founders attend one booking?", "Group consultations are planned for later. Whether a customer may bring a colleague to a one-to-one link is something to state in your description."],
    ],
    related: ["/solutions/bookacall-for-strategy-sessions", "/solutions/bookacall-for-management-consultants", "/scheduling/buffer-time-management"],
  },
  "/solutions/bookacall-for-technology-consultants": {
    title: "BookACall for Technology Consultants", heading: "Vendor-neutral advice with the context collected first",
    description: "For technology consultants: system selection and migration calls, safe intake questions and approved meeting tools.",
    lead: "Clients come with a platform to choose, a migration to plan or a supplier’s proposal to question. Knowing which before the call changes everything.",
    sections: [
      { kind: "table", heading: "Match the length to the job", columns: ["Situation", "Suggested length"], rows: [
        ["Is this vendor quote reasonable in shape?", "30 minutes"],
        ["Planning a move off an ageing system", "60 minutes"],
        ["Do we even need a consultant?", "15 minutes"],
      ] },
      { kind: "list", heading: "Intake without exposing secrets", intro: "Tell clients plainly not to paste credentials, keys or customer records into the form.", items: [
        "Current systems and roughly how old they are.",
        "Number of people who rely on them daily.",
        "The trigger: contract renewal, outage, growth or audit.",
        "Any tools or hosting choices already ruled out.",
      ] },
      { kind: "prose", heading: "Meetings inside client policy", paragraphs: [
        "Some organisations permit only certain video tools. You can choose Google Meet, Zoom or a manual link; for the manual option, make sure the address you provide is one you can secure. Zoom meetings are designed to support a waiting room, with passwords where applicable.",
        "If your client uses Microsoft 365, Outlook calendar conflict checking covers your own diary. It does not mean Microsoft Teams links are generated; that is not planned support.",
      ] },
      { kind: "cards", heading: "Independence", items: [
        ["Declare ties", "If you earn referral income from a vendor, say so in the description."],
        ["Limit liability in words", "A single call gives direction, not a verified assessment of their environment."],
        ["Separate selection from delivery", "Tell the client whether your firm would also bid to implement what you recommend."],
        ["Admit gaps", "If you have not used a product, say so before offering a view on it."],
      ] },
      { kind: "steps", heading: "A hypothetical second opinion on a proposal", intro: "An operations manager books 30 minutes about a supplier’s migration quote.", items: [
        ["Before the call", "They describe the quote’s main parts without attaching confidential pricing unless both of you agree how."],
        ["Test the assumptions", "Ask what the supplier assumed about data volume, downtime and who cleans old records."],
        ["Find what is missing", "Look for training, rollback and support after go-live."],
        ["Hand back questions", "Give the manager a short list to put to the supplier."],
        ["State confidence", "Say which points you could not judge without seeing the environment."],
      ] },
      { kind: "table", heading: "Advice versus assessment", columns: ["A single call can", "It cannot"], rows: [
        ["Point out risks to investigate", "Certify that a system is secure"],
        ["Compare approaches in outline", "Guarantee a migration will finish on time"],
        ["Suggest questions for vendors", "Replace contract review by a lawyer"],
      ] },
      { kind: "prose", heading: "Availability for project-based work", paragraphs: [
        "Cutovers and go-live weekends are the times you are least able to talk. Block them when the plan is agreed, and block the day after as well. For advisory calls, a notice period of a couple of days gives you time to read about an unfamiliar product, while a limited advance window avoids slots booked before your next project dates are known.",
      ] },
      { kind: "list", heading: "Follow-up that stays within a session", intro: "Promise only what you can send promptly.", items: [
        "The options discussed and the condition under which each makes sense.",
        "Open questions the client must answer internally.",
        "Anything that would need a paid engagement to verify.",
      ] },
    ],
    faqs: [
      ["Can several people from the client dial in?", "The booking is made and paid by one person. Say in your description whether you welcome colleagues on the same call."],
      ["Do I get the client’s details in advance?", "Name, contact details, topic, description and any questionnaire answers are collected when the booking is made."],
      ["Can I take calls during an on-call rotation?", "Add those periods as unavailable dates or keep them in a synced calendar so they are never offered."],
      ["Can I send a written recommendation afterwards?", "You can, through your own channels. The booking itself does not include a document delivery feature."],
    ],
    related: ["/solutions/bookacall-for-technical-consultations", "/solutions/bookacall-for-software-developers", "/integrations/microsoft-outlook"],
  },
  "/solutions/bookacall-for-software-developers": {
    title: "BookACall for Software Developers", heading: "Paid pairing, code questions and architecture talk",
    description: "BookACall for developers: debugging and review sessions, repository etiquette, timezone-aware slots and focus time.",
    lead: "Developers get pinged for “one bug” by people across the world. A booking link can turn that into a bounded session with the error described in advance.",
    sections: [
      { kind: "cards", heading: "Session ideas", items: [
        ["Unblock me", "Thirty minutes on one failing build, query or deployment."],
        ["Design review", "Sixty minutes walking through a schema or service boundary."],
        ["Career or library question", "Fifteen minutes from a maintainer or experienced practitioner."],
      ] },
      { kind: "list", heading: "Make the caller reproduce it first", intro: "Intake prompts that save debugging time:", items: [
        "Language, framework and runtime in use.",
        "The exact error message, with secrets removed.",
        "What you expected and what happened instead.",
        "A link to a minimal reproduction, if one can be shared.",
      ] },
      { kind: "steps", heading: "Running a clean session", items: [
        ["Confirm access rules", "Have the caller share their screen rather than handing you credentials."],
        ["Agree the target", "Pick one outcome in the first minutes."],
        ["Stop on time", "Your buffer is for notes, not for a free extension."],
        ["Suggest a rebooking", "Unfinished work can become another session."],
      ] },
      { kind: "prose", heading: "Employment and ownership", paragraphs: [
        "If you are employed, check moonlighting and intellectual property clauses before selling sessions. Decide what happens to code written during a call, and say whether you will write any at all.",
        "Protect focus blocks by opening evenings or a single weekday, and let your synced calendar rule out standups and release windows.",
      ] },
      { kind: "table", heading: "Boundaries worth writing down", columns: ["Request", "Your possible answer"], rows: [
        ["Fix it for me after the call", "Separate work, agreed outside the booking"],
        ["Look at our private repository", "Only by screen share, with the owner present"],
        ["Help with an assessment or exam task", "Explain concepts, do not produce the submission"],
      ] },
      { kind: "prose", heading: "A hypothetical “unblock me” half hour", paragraphs: [
        "A developer abroad books because a deployment fails only in production. Their intake names the runtime, pastes the error with keys removed and says it began after a dependency update. You skim it beforehand and note two things to compare between environments.",
        "On the call they share the screen and type; you ask questions. If the cause is not found in time, leave them a written order of checks if you promised one, and let them decide whether to book again.",
      ] },
      { kind: "table", heading: "Choosing a rate and length", intro: "Amounts are yours to set; this only shows what each length should cover.", columns: ["Length", "Realistic outcome", "Price consideration"], rows: [
        ["15 min", "A direction to investigate", "Includes the time spent reading intake"],
        ["30 min", "One diagnosed or narrowed problem", "Your most repeatable offer"],
        ["60 min", "A design discussed with trade-offs", "Allow for reading diagrams beforehand"],
      ] },
      { kind: "list", heading: "Say this in your service description", intro: "Callers should know the ground rules before paying.", items: [
        "Which languages and platforms you are willing to look at.",
        "That the caller drives and keeps hold of their own access.",
        "Whether the session may be about code under someone else’s licence or contract.",
        "What happens if their environment cannot be shown on screen.",
      ] },
    ],
    faqs: [
      ["Can I decline a problem I cannot help with?", "Yes, under your published terms. Cancel early and handle the refund so the caller can look elsewhere."],
      ["Can I offer open-source help at a different price?", "Create a separate service with its own price and describe who it is intended for. Checking that is up to you."],
      ["Does BookACall include a shared code editor?", "No. The meeting happens on Google Meet, Zoom or your own link, using whatever tools you both bring."],
      ["Will a caller in another country see correct times?", "Slots are shown in their timezone, and bookings are stored in UTC with the timezone identifiers kept."],
    ],
    related: ["/solutions/bookacall-for-technical-consultations", "/solutions/bookacall-for-technology-consultants", "/features/timezone-management"],
  },
  "/solutions/bookacall-for-ai-consultants": {
    title: "BookACall for AI Consultants", heading: "Separate the real AI use case from the hype",
    description: "For AI consultants: feasibility and automation sessions, data-safety intake, expectation setting and fast-changing offers.",
    lead: "Many callers arrive knowing they want AI but not what for. A structured session helps them find out whether there is a problem worth automating.",
    sections: [
      { kind: "steps", heading: "A feasibility conversation", items: [
        ["Name the task", "Which repeated piece of work is slow or costly today?"],
        ["Check the inputs", "What information exists, and may it legally be used?"],
        ["Define good enough", "How wrong can an output be before it causes harm?"],
        ["Pick the next step", "Prototype, buy, wait or leave the process alone."],
      ] },
      { kind: "table", heading: "Offers for different stages", columns: ["Stage", "Service", "Length"], rows: [
        ["Curious", "Is this a fit?", "15 min"],
        ["Has a candidate process", "Automation scoping", "60 min"],
        ["Already built something", "Prompt and workflow review", "30 min"],
      ] },
      { kind: "list", heading: "Intake guardrails", intro: "Ask for descriptions of data, never the data itself.", items: [
        "Industry and the process in question.",
        "Whether personal or sensitive information is involved.",
        "Tools already tried and where they failed.",
      ] },
      { kind: "prose", heading: "Keeping offers current", paragraphs: [
        "This field moves quickly. Revisit service descriptions often, and disable ones that now promise something outdated. A short maximum advance window avoids calls booked about a tool that has changed by the date.",
        "Be explicit that you are not certifying a system as accurate, safe or compliant in a single session. Your own professional duties apply to anything you recommend.",
      ] },
      { kind: "cards", heading: "Pitfalls in AI conversations", items: [
        ["Demo expectations", "A caller may expect something built live. Say whether your session includes any hands-on work."],
        ["Running costs", "Avoid quoting another provider’s prices from memory; ask the client to check current terms."],
        ["Missing owner", "An automation needs a person who checks its output, so ask who that will be."],
      ] },
      { kind: "prose", heading: "A hypothetical scoping hour", paragraphs: [
        "A small accounts team wants to “use AI on invoices”. Their intake reveals the real pain: retyping supplier details from scanned documents. In the session you ask how many layouts arrive, who checks the figures today and what happens when one is wrong.",
        "You may conclude that a template from their existing software covers most cases and only the remainder needs anything cleverer. Saying so is a useful result, even though it sells no project.",
      ] },
      { kind: "table", heading: "Answers that should slow a client down", columns: ["They say", "You explore"], rows: [
        ["“We have lots of data”", "Is it accessible, accurate and permitted for this use?"],
        ["“It must never be wrong”", "Can a person review every output?"],
        ["“We want it this month”", "Which part is small enough to test safely?"],
        ["“Staff will not mind”", "Has anyone asked the people whose work changes?"],
      ] },
      { kind: "list", heading: "What a client should leave knowing", intro: "End a session by checking that these are clear to them.", items: [
        "The one process worth examining first, or the reason none is yet.",
        "What information they must tidy or obtain permission to use.",
        "How a small trial would be judged, and by whom.",
        "Which risks need their own legal, security or privacy review.",
      ] },
    ],
    faqs: [
      ["What should I send after the call?", "Whatever you promised in the service description, such as a short list of next steps, sent through your own channels."],
      ["Can I publish a training session for a whole team?", "Group consultations are roadmap. A one-to-one booking suits scoping with one decision maker better than staff training."],
      ["Does BookACall use AI to match clients to me?", "Not initially. AI-powered discovery and summaries appear only on the longer-term roadmap."],
      ["Can I record the call to produce notes?", "Recording is outside the booking design. If you use your meeting tool to record, obtain consent and follow applicable law."],
    ],
    related: ["/solutions/bookacall-for-technology-consultants", "/solutions/bookacall-for-product-consultants", "/features/consultation-services"],
  },
  "/solutions/bookacall-for-career-mentors": {
    title: "BookACall for Career Mentors", heading: "CV reviews, mock interviews and next-move talks",
    description: "BookACall for career mentors: session types for job seekers, affordable entry options, evening slots and fair promises.",
    lead: "Job seekers often need help on a deadline and outside office hours. Your availability and service list can reflect both facts.",
    sections: [
      { kind: "cards", heading: "What mentees usually need", items: [
        ["Application review", "Thirty minutes on a CV or portfolio for a particular kind of role."],
        ["Mock interview", "Sixty minutes: practice first, then specific feedback."],
        ["Offer or move decision", "Fifteen or thirty minutes to weigh a choice before replying."],
      ] },
      { kind: "list", heading: "Ask for the target", intro: "Generic advice helps nobody, so gather:", items: [
        "The role and seniority being pursued.",
        "Interview or application date, if there is one.",
        "A link to the CV, shared with whatever access the mentee chooses.",
        "The part of the process that has gone wrong so far.",
      ] },
      { kind: "prose", heading: "Timing", paragraphs: [
        "Open early mornings, evenings or Saturdays for people who are employed while searching. Keep the minimum notice short enough for an interview that appears midweek, yet long enough for you to read what was sent.",
        "Hiring seasons and graduation periods can spike demand. A weekly maximum keeps you from taking more than you can prepare for.",
      ] },
      { kind: "table", heading: "Promise carefully", columns: ["Reasonable to say", "Avoid saying"], rows: [
        ["You will get feedback on your answers", "You will get the job"],
        ["I share how I have seen hiring work", "This is how every employer decides"],
        ["We will tighten your CV’s focus", "Your CV will pass every screening tool"],
      ] },
      { kind: "steps", heading: "Running a mock interview hour", items: [
        ["Set the scene", "Confirm the role and the interview stage being rehearsed."],
        ["Interview without interrupting", "Hold your notes until the practice round ends."],
        ["Give feedback in order", "Start with the change most likely to matter on the day."],
        ["Repeat one answer", "Let the mentee try the weakest question again before time is up."],
      ] },
      { kind: "list", heading: "Checklist before reading someone’s CV", intro: "Job application material is personal data, so handle it deliberately.", items: [
        "Say on your page how the document should be shared and how long you keep your copy.",
        "Ask mentees to remove home address and identity numbers that your feedback does not need.",
        "Do not forward a CV to an employer or contact without clear permission.",
        "Delete copies when you said you would.",
      ] },
      { kind: "prose", heading: "A hypothetical late-notice interview", paragraphs: [
        "Someone learns on Monday that their interview is on Thursday and finds your link that evening. With a one-day notice period they can take a Wednesday slot; with a week’s notice they see nothing useful. Decide which of those you want, then tell them in the service text what you can realistically cover at short notice.",
      ] },
      { kind: "cards", heading: "Giving feedback a job seeker can use", items: [
        ["Be specific", "Quote the answer or CV line you mean, then show one alternative."],
        ["Limit the list", "Three changes before a deadline beat a dozen that cannot all be made."],
        ["Separate taste from practice", "Say when a point is your own preference rather than something widely expected."],
        ["Mind confidence", "Name what already works, so the person does not discard it."],
      ] },
    ],
    faqs: [
      ["Can a mentee book several mock interviews at once?", "Each session is booked and paid separately. Multi-session packages are on the roadmap."],
      ["What if the interview is cancelled after they book me?", "Your rescheduling and refund policy applies. A flexible rule for this case is worth stating on the page."],
      ["Can I price lower for students?", "You can create a separate student service or apply a discount. Checking eligibility is your responsibility."],
      ["What if I also recruit for an employer?", "Disclose it, and make sure a paid session is never presented as a route into your own vacancies."],
    ],
    related: ["/solutions/bookacall-for-mentors", "/solutions/bookacall-for-professional-guidance", "/solutions/bookacall-for-hr-consultants"],
  },
};

export default pages;
