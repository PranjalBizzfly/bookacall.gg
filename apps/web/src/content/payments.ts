import type { PageContent } from "./types.ts";

// Routes 161-190. Source: SRS v1.0 and packages/core. No prices, rates or provider terms are stated.
const P = "/payments/";
const providerNotice = (name: string) =>
  `${name} is a potential payment provider for BookACall. No provider has been confirmed, and this integration is not available yet.`;

const pages: Record<string, PageContent> = {
  "/payments/consultation-payments": {
    title: "Consultation Payments", heading: "Paying for a consultation, from the customer's side",
    description: "How a customer is designed to pay for a consultation on BookACall: what they see, when the slot is held and when it is confirmed.",
    lead: "You have picked a person, a service and a time. This page explains what happens to your money and your slot from that point.",
    sections: [
      { kind: "steps", heading: "From chosen time to confirmed call", items: [
        ["Review the booking", "Check the service, duration, time in your own timezone, currency and amount."],
        ["Start checkout", "The time is reserved for you temporarily, so another visitor cannot take it while you pay."],
        ["Pay on the provider's checkout", "Card details are entered with the payment provider and are not stored by BookACall."],
        ["Wait for verification", "The platform confirms the booking once the provider's signed notification has been checked."],
        ["Receive the details", "Confirmation and meeting information are sent to you and the consultant."],
      ] },
      { kind: "cards", heading: "Before you press pay", items: [
        ["No account needed", "You give your name, email and mobile number, and later reach the booking through a secure link."],
        ["Policy up front", "The consultant's cancellation policy is shown on their profile. Read it before paying."],
        ["Price stays recorded", "If the consultant raises their price next week, your booking keeps the amount you agreed to."],
        ["Your questions", "Along with contact details you add a consultation topic and a description, so the consultant can prepare."],
      ] },
      { kind: "list", heading: "Ways to pay", intro: "The methods offered will depend on the provider and account behind the checkout. Possibilities include:", items: [
        "UPI", "Credit and debit cards", "Net banking", "International cards", "Wallets and other regional methods",
      ] },
      { kind: "prose", heading: "Paying from another country", paragraphs: [
        "Check which currency you are choosing before you continue. A consultant may have entered separate prices in INR, AED and USD, and they need not be equivalents of one another. If your card is issued in a different currency, your bank may convert the amount and apply its own charges. Those are outside the booking page, so ask your card issuer if the final figure matters to you.",
      ] },
      { kind: "table", heading: "Statuses you might see on your booking", columns: ["Status", "What it means for you"], rows: [
        ["Slot Held", "The time is set aside while you complete checkout"],
        ["Payment Pending", "No verified payment has been recorded yet"],
        ["Confirmed", "Money was verified and the appointment is yours"],
        ["Payment Failed", "The attempt did not succeed; check before trying again"],
        ["Expired", "The hold ran out before the booking was completed"],
        ["Refund Pending", "Money is due back to you and is being processed"],
      ] },
      { kind: "prose", heading: "If something interrupts you", paragraphs: [
        "Closing the tab or losing signal does not by itself cancel a payment already sent. Check your email before paying a second time. If no money moved, the held time is released after the payment timeout and you can choose it again if it is still free.",
        "Suppose, hypothetically, that your bank app asks for approval and you only see the request ten minutes later. Look at the booking link first. If the hold has lapsed and someone else now has the time, a payment that still goes through is meant to be marked for return rather than squeezed in beside the other booking.",
      ] },
      { kind: "list", heading: "After you have paid", intro: "Messages and actions to expect from the design:", items: [
        "An email confirming the money and one confirming the appointment", "The meeting link, or a note that it is still being generated",
        "Reminders ahead of the session", "A way to reschedule or cancel within the consultant's policy",
        "A request for feedback once the consultation is over",
      ] },
    ],
    faqs: [
      ["Can I book now and pay after the call?", "No. The design requires payment before a booking is confirmed."],
      ["How long is my slot held?", "For a configurable payment timeout. [Placeholder: default hold duration]."],
      ["Is my payment the same as my confirmation?", "No. They are separate planned messages: one acknowledges the money, the other tells you the booking itself is confirmed."],
      ["Can someone else pay on my behalf?", "The booking records your contact details; the checkout provider decides what payment instruments it accepts. [Placeholder: policy on third-party payers]."],
    ],
    related: [P + "payment-confirmation", P + "payment-failure-management", P + "downloadable-receipts"],
  },
  "/payments/payment-processing": {
    title: "Payment Processing", heading: "What happens between “Pay” and “Confirmed”",
    description: "The processing pipeline BookACall is designed around: provider layer, signed webhooks, duplicate protection and stored records.",
    lead: "A payment is a sequence of messages between your browser, a payment provider and the booking system. This is how each one is meant to be treated.",
    sections: [
      { kind: "prose", heading: "One layer, several possible providers", paragraphs: [
        "BookACall is designed with a provider abstraction layer. Booking logic asks for a payment and receives events in a common shape, so adding or replacing a provider should not mean rewriting how bookings work.",
        "Before any money is requested, the chosen time is reserved temporarily and the amount is fixed from the service, duration and currency the customer picked. The processor therefore knows what it expects to receive before the provider reports anything.",
      ] },
      { kind: "table", heading: "Which signal is trusted", columns: ["Signal", "How it is treated"], rows: [
        ["Browser lands on a success page", "Informational only; it cannot confirm anything"],
        ["Webhook with a valid signature", "Eligible to change the booking"],
        ["Webhook with a missing or wrong signature", "Rejected"],
        ["Same event delivered again", "Recognised and ignored"],
      ] },
      { kind: "steps", heading: "Handling a capture event", items: [
        ["Check the signature", "It is computed over the raw message body and compared before anything else is read."],
        ["Look for earlier processing", "An event already handled, or a booking already confirmed, leads to no change."],
        ["Compare amount and currency", "A mismatch goes to review instead of confirming."],
        ["Check booking and slot", "If the booking is closed or the time has gone, the decision is a refund."],
        ["Record the result", "The decision and the booking change run inside one database transaction."],
      ] },
      { kind: "prose", heading: "Why processing is built to be repeatable", paragraphs: [
        "Providers can send the same notification more than once, and networks can delay or reorder messages. A processor that assumes one tidy delivery will eventually confirm twice or refund the wrong booking. Treating every event as possibly repeated, and checking the booking's current state before acting, keeps the outcome the same however many times a message arrives. Delayed and duplicate webhooks are both named test cases for the build.",
      ] },
      { kind: "cards", heading: "What follows a confirmed payment", items: [
        ["Meeting creation", "A Google Meet, Zoom or manual link is attached; a failure here leaves the booking confirmed and is retried."],
        ["Notifications", "Customer and consultant are told that money arrived and the appointment stands."],
        ["Records", "Payment history and, where offered, invoices and receipts draw on the stored transaction."],
        ["Outbound events", "The design lists payment.success, payment.failed and payment.refunded among webhook events for integrators."],
      ] },
      { kind: "list", heading: "What is kept for each payment", intro: "The record is planned to include:", items: [
        "Booking, customer, consultant and company identifiers", "Provider transaction ID and payment method",
        "Amount, currency, gateway fee, tax and net amount", "Status, refund details and timestamps",
      ] },
      { kind: "list", heading: "Cases a reviewer should walk through", intro: "If you are evaluating the design, trace each of these from message to final state:", items: [
        "Two notifications for one capture arriving almost together", "A capture reported after the hold has timed out",
        "A failure reported first and a success reported later", "A browser that never returns from checkout",
        "A paid booking whose meeting service is unreachable",
      ] },
    ],
    faqs: [
      ["Why not confirm as soon as the browser returns?", "A return address can be opened without paying. Only a verified message from the provider is evidence."],
      ["How are amounts stored?", "As precise values with an explicit currency code, using whole minor units to avoid rounding drift."],
      ["Can a refunded booking be confirmed by an old event?", "The booking status rules do not allow a refunded booking to move back to confirmed."],
      ["Does the customer have to keep the page open?", "No. Confirmation relies on the provider notifying the server, which does not depend on the customer's browser."],
    ],
    related: [P + "payment-gateway-integration", P + "payment-security", P + "payment-reconciliation"],
  },
  "/payments/paid-booking-software": {
    title: "Paid Booking Software", heading: "Choosing software that charges before it books",
    description: "What to look for in paid booking software, and how BookACall is designed to tie each confirmed meeting to a verified payment.",
    lead: "A calendar link fills your week. A paid booking system also decides who is allowed onto it, and what happens when money and time disagree.",
    sections: [
      { kind: "table", heading: "Manual arrangement compared with the BookACall design", columns: ["Task", "By hand", "Designed behaviour"], rows: [
        ["Agreeing a price", "Negotiated by message", "Shown per service and duration"],
        ["Collecting money", "Send details, ask for a screenshot", "Checkout inside the booking flow"],
        ["Holding the time", "A mental note", "Temporary slot hold with a timeout"],
        ["Sending the link", "Create and paste it yourself", "Generated after verified payment"],
      ] },
      { kind: "prose", heading: "An illustrative case", paragraphs: [
        "Picture a hypothetical advisor who offers a 30 minute review. Two visitors open Thursday at 4 pm. The first to start checkout gets a temporary hold, and the second is offered other times. If the first never pays, the hold lapses and Thursday at 4 pm returns to the page. The advisor does nothing in either case.",
        "Now suppose the first visitor does pay, but the advisor's video account is briefly unreachable. The appointment stays confirmed, the link is marked as still being generated and the system tries again, so the customer is not asked to pay or book a second time.",
      ] },
      { kind: "list", heading: "Questions worth asking any vendor", intro: "Use these to test a product, including this one:", items: [
        "Can two people pay for the same time?", "What confirms a booking: a web page or a signed provider message?",
        "What happens if payment arrives after the hold expires?", "Does a refund have its own record, separate from cancellation?",
        "Do old bookings keep their original price?", "Is a customer forced to register before they can pay?",
        "Can you export payment records if you leave?",
      ] },
      { kind: "cards", heading: "What else the booking has to carry", items: [
        ["Availability", "Working hours, breaks, holidays, buffers and notice periods decide which times can be sold at all."],
        ["Calendars", "Busy time from Google Calendar or Outlook is meant to be removed before a customer sees slots."],
        ["Reminders", "Customers are due messages 24 hours, 1 hour and 15 minutes ahead."],
        ["Policies", "Rescheduling and cancellation follow rules the consultant sets."],
      ] },
      { kind: "steps", heading: "Trying the idea before you commit", items: [
        ["List your offers", "Write each service, its length and the amount you intend to charge."],
        ["Write your refund wording", "Cover late changes, missed sessions and your own cancellations."],
        ["Check how you can be paid", "Merchant eligibility and currencies vary, so ask before assuming."],
        ["Walk through as a customer", "Count the steps from opening your link to receiving the meeting details."],
      ] },
      { kind: "prose", heading: "Signs you have outgrown manual collection", paragraphs: [
        "You are probably ready for payment-first booking if you often chase transfers, hold times for people who never pay, or search chat history to learn what was agreed. If you take a few sessions a year from clients you invoice monthly, the benefit is smaller and your current habit may serve you well enough.",
      ] },
      { kind: "cards", heading: "Where it may not fit", items: [
        ["Group sessions", "Selling several seats in one call is on the roadmap, not in the first release."],
        ["Packages", "Bundles and recurring plans are also planned for later."],
        ["Pay after delivery", "The flow is built around payment first."],
      ] },
    ],
    faqs: [
      ["Is BookACall available to buy today?", "No. It is in development, and this page describes the intended design."],
      ["Does it replace my calendar?", "No. It is designed to read busy times from Google Calendar or Outlook and offer only free slots."],
      ["Can a whole team use it?", "Company accounts with several consultants, separate permissions and company reports are part of the design."],
      ["Can I take a booking for free?", "The flow described requires payment before confirmation. [Placeholder: handling of free or zero-priced services]."],
    ],
    related: [P + "consultation-payments", "/marketing/features-overview", "/pricing"],
  },
  "/payments/consultation-pricing": {
    title: "Consultation Pricing", heading: "Deciding what each call should cost",
    description: "Set prices per service and duration on BookACall, with options for currency, tax, discounts, booking fees and refund policy.",
    lead: "You set your own prices. BookACall is designed to store them per service and per duration, so a quick question and a deep review need not share a rate.",
    sections: [
      { kind: "table", heading: "A sample price grid", intro: "Hypothetical figures in INR to show the structure, not recommendations.", columns: ["Service", "15 min", "30 min", "60 min"], rows: [
        ["Business guidance", "1,000", "5,000", "10,000"],
        ["Strategy session", "Not offered", "Not offered", "50,000"],
      ] },
      { kind: "prose", heading: "Decisions to make first", paragraphs: [
        "Ask what you can actually deliver in each length. Fifteen minutes suits one focused question; an hour allows preparation, discussion and next steps. You can disable a duration or a whole service when it is not worth your time, and you do not have to fill every cell of the grid.",
        "Price changes apply to new bookings. A booking already made keeps its original price and pricing details.",
      ] },
      { kind: "cards", heading: "Settings attached to a price", items: [
        ["Currency and amount", "Entered by you for each currency you accept."],
        ["Tax applicability", "Whether tax applies. Which tax, and at what rate, is your responsibility to determine."],
        ["Discount or promotional price", "A reduced figure for an offer period or audience you choose."],
        ["Booking fee", "A separate charge on top of the consultation price, where used."],
        ["Gateway fee handling", "How the payment provider's charge is accounted for."],
        ["Refund policy", "The terms a customer accepts along with the price."],
      ] },
      { kind: "steps", heading: "Working out a figure of your own", items: [
        ["Count the whole job", "Include reading the customer's notes, the call itself and any follow-up you promise."],
        ["Allow for gaps", "Buffers between calls limit how many sessions fit in a day."],
        ["Note the deductions", "Provider charges, tax and any platform share affect what you keep."],
        ["Describe the outcome", "Write what the customer leaves with, then ask whether the price matches that sentence."],
      ] },
      { kind: "prose", heading: "A hypothetical price change", paragraphs: [
        "Suppose a consultant raises a 30 minute review from ₹5,000 to ₹6,000 on a Monday. A customer who booked the previous Friday for a date two weeks ahead still holds a booking at ₹5,000, and any refund is worked out from what that customer paid. Someone opening the link on Tuesday sees the new amount. Because each record keeps its own pricing, there is no need to hunt down old bookings and correct them.",
      ] },
      { kind: "prose", heading: "Discounts without confusion", paragraphs: [
        "If you run a promotional price, decide who it is for and when it ends before you enter it. A customer who booked during the offer keeps that figure on their booking. Someone arriving the day after should see no trace of it in the amount, so remove any mention from your service description at the same time.",
      ] },
      { kind: "list", heading: "A short review before publishing", intro: "Read your own service page as a stranger would, then check:", items: [
        "Each service name says what the customer will get", "Longer sessions are priced the way you intend, not by accident",
        "The refund policy covers lateness and no-shows", "Any promotion has a clear end that you will remember to apply",
        "Every currency shown is one your payment account can collect",
      ] },
    ],
    faqs: [
      ["Does BookACall suggest a rate?", "No. It stores the prices you choose and makes no claim about what you can earn."],
      ["Can I offer a custom length such as 45 minutes?", "The defaults are 15, 30 and 60 minutes. Custom durations are planned for the future."],
      ["Can two services of the same length cost different amounts?", "Yes. Each service and duration carries its own price, so a technical review and a general discussion can differ."],
      ["Who sets prices inside a company?", "That depends on the permissions the company configures. Agree internally who may change an amount before publishing."],
    ],
    related: [P + "multiple-currency-payments", P + "consultation-booking-fees", "/features/individual-pricing-management"],
  },
  "/payments/multiple-currency-payments": {
    title: "Multiple Currency Payments", heading: "Pricing in INR, AED and USD side by side",
    description: "How BookACall is designed to handle consultation prices in INR, AED and USD without automatic conversion by default.",
    lead: "If your customers sit in different countries, you can give one service a separate price in each currency instead of letting a rate decide it for you.",
    sections: [
      { kind: "prose", heading: "No silent conversion", paragraphs: [
        "Prices are not converted between currencies unless you explicitly enable currency conversion. A USD price is the number you typed, and it does not shift when exchange rates move. [Placeholder: source and timing of rates if conversion is enabled].",
      ] },
      { kind: "table", heading: "Separate prices or one currency?", columns: ["Approach", "Upside", "Cost to you"], rows: [
        ["A single currency", "One figure to maintain", "Some clients must work out the equivalent"],
        ["A price per currency", "Each market sees a deliberate figure", "More amounts to review when rates move"],
        ["Conversion you enable", "Less manual upkeep", "The displayed figure can change"],
      ] },
      { kind: "steps", heading: "Setting up a second currency", items: [
        ["Confirm your account can accept it", "Not every payment account can collect or settle every currency."],
        ["Add the price", "Enter an amount for each service and duration you want to sell in that currency."],
        ["Check gaps", "A duration without a price in the chosen currency needs a decision: add one or leave it unavailable."],
        ["Preview as a customer", "Confirm the currency choice and amount read clearly on a phone."],
      ] },
      { kind: "prose", heading: "A hypothetical three-market consultant", paragraphs: [
        "Imagine a technology adviser with clients in Pune, Dubai and Boston. She enters rupee, dirham and dollar amounts for her 30 minute session and only a dollar and dirham amount for the 60 minute one. A visitor chooses a currency before seeing the price, then picks a date. Each resulting payment is recorded in the currency chosen, and her month shows three separate totals rather than one blended number.",
      ] },
      { kind: "cards", heading: "Consequences for records", items: [
        ["Each payment has a code", "An amount is never stored without saying which currency it is."],
        ["Reports stay separate", "Totals are shown by currency rather than adding unlike figures together."],
        ["Mismatches are caught", "If the captured currency differs from the expected one, the payment is set aside for review."],
        ["Refunds follow the original", "Money returned should be recorded in the currency in which it was paid."],
      ] },
      { kind: "list", heading: "Upkeep worth scheduling", intro: "Separate prices stay sensible only if someone looks at them. Review:", items: [
        "Whether each amount still reflects what you intend to charge in that market", "Discounts that were set in one currency but forgotten in the others",
        "Currencies nobody has chosen for some time", "Any change to what your payment account is able to collect",
        "Refund wording, so it reads correctly for every currency offered",
      ] },
      { kind: "prose", heading: "Collection and settlement are different questions", paragraphs: [
        "Showing a price in a currency does not mean the money arrives in your bank in that currency. A provider may be able to charge a customer in dollars yet pay out in another currency, or may not support the charge at all. Confirm both halves with whichever provider is used, and tell your accountant which currencies will appear in your books.",
      ] },
    ],
    faqs: [
      ["Can more currencies be added?", "The architecture is meant to support additional currencies. INR, AED and USD are the initial three."],
      ["Who chooses the currency?", "The customer selects from the currencies you priced for that service, then sees the matching amount."],
      ["Should the three prices be equal in value?", "That is your commercial choice. The design does not require them to match at any exchange rate."],
      ["Can a customer switch currency after paying?", "The booking keeps its original payment details, so a change would mean a separate decision about refunding and booking again."],
    ],
    related: [P + "inr-consultation-payments", P + "usd-consultation-payments", P + "aed-consultation-payments"],
  },
  "/payments/inr-consultation-payments": {
    title: "INR Consultation Payments", heading: "Charging in Indian rupees",
    description: "Planned INR consultation payments on BookACall: rupee pricing, possible UPI and net banking methods, and what to check first.",
    lead: "For consultants serving customers in India, the questions are usually about which payment methods appear and whose account receives the money.",
    sections: [
      { kind: "list", heading: "Methods customers may expect", intro: "Availability depends on the payment provider eventually used and on the merchant account:", items: [
        "UPI", "Domestic credit and debit cards", "Net banking", "Wallets",
      ] },
      { kind: "cards", heading: "Rupee pricing in practice", items: [
        ["Whole amounts", "You might list a 30 minute call at ₹5,000, a hypothetical figure. The system records it in paise."],
        ["Timezone", "A consultant in Asia/Kolkata sets hours locally, while a customer abroad sees converted times."],
        ["Mobile checkout", "Booking links are often opened from social apps, so the flow is designed mobile first."],
        ["Country code", "The booking form asks for a mobile number with its country code, useful when some callers are overseas."],
      ] },
      { kind: "prose", heading: "Where Indian clients come from", paragraphs: [
        "Many requests for advice begin in a social message or an email signature. A rupee price on the linked page answers the cost question before any conversation, and the customer can decide privately. Give a clear service description alongside it, since a higher figure with a vague title is hard to justify to someone who has never spoken to you.",
      ] },
      { kind: "steps", heading: "A hypothetical UPI booking", intro: "Assuming the eventual provider and account offer UPI:", items: [
        ["Customer picks a slot", "The time is held while checkout is open."],
        ["Approves in their UPI app", "They leave the browser for a moment and may not come back to it."],
        ["Server hears from the provider", "A signed notification, not the customer's screen, settles the outcome."],
        ["Late approval", "If it arrives after the hold, the slot is checked again before anything is confirmed."],
      ] },
      { kind: "table", heading: "Check before listing INR prices", columns: ["Question", "Why it matters"], rows: [
        ["Is the merchant account eligible for INR?", "Without eligibility the currency cannot be collected"],
        ["Where does the money settle?", "Company, central platform or an approved connected account"],
        ["Are overseas cards accepted?", "Cross-border eligibility is not automatic"],
        ["Who raises refunds?", "The party holding the money must be able to return it"],
      ] },
      { kind: "prose", heading: "Paperwork and obligations", paragraphs: [
        "BookACall plans to store a tax amount with each payment and to offer invoices and receipts. It does not decide whether you must register for or charge any tax. Consult a qualified professional about your obligations.",
        "[Placeholder: required invoice fields for Indian sellers, to be confirmed before release].",
      ] },
      { kind: "prose", heading: "When a rupee payment does not complete", paragraphs: [
        "A customer may switch to a banking app, lose signal or let an approval request expire. Ask them to open their booking link and check their account before trying again. If money was debited but the booking is not confirmed, the transaction reference from their bank and the booking reference together give support something to trace. Do not ask them to send card or UPI PIN details to anyone.",
      ] },
      { kind: "list", heading: "Details to have ready", intro: "Gathering these early avoids a rushed setup later:", items: [
        "The legal name that should appear to customers", "The bank account intended to receive rupee funds",
        "Your written cancellation and refund terms", "A decision on whether any booking fee is added",
        "The person who will answer payment queries from customers",
      ] },
    ],
    faqs: [
      ["Will UPI definitely be offered?", "It is listed as a possible method. It depends on the gateway selected and your account."],
      ["Can an overseas customer pay a rupee price?", "Possibly, if the account is permitted to take international payments. This is not guaranteed."],
      ["Can I show only INR and no other currency?", "Yes, by design. Add prices only in the currencies you want to offer for a service."],
      ["Can customers pay cash and still book?", "The design confirms a booking only after verified online payment, so cash is not part of the described flow."],
    ],
    related: [P + "multiple-currency-payments", P + "razorpay-integration", P + "invoice-generation"],
  },
  "/payments/usd-consultation-payments": {
    title: "USD Consultation Payments", heading: "Offering a US dollar price to global clients",
    description: "What to consider when pricing consultations in USD on BookACall, from cross-border eligibility to timezones and settlement.",
    lead: "A dollar price is a common choice for international clients. Accepting it involves more than adding a currency symbol.",
    sections: [
      { kind: "cards", heading: "Three things to separate", items: [
        ["Display currency", "What the customer reads, for example a hypothetical $100 for a 30 minute technical consultation."],
        ["Collection currency", "What the payment account is permitted to charge."],
        ["Settlement currency", "What actually reaches the receiving bank account, which may differ."],
      ] },
      { kind: "prose", heading: "Cross-border questions", paragraphs: [
        "Whether you can take USD from abroad depends on your merchant country, the provider's eligibility rules and regulation. BookACall will not assume any account can do it. Confirm this with the provider before you publish a dollar price, since a price that cannot be collected only creates failed checkouts.",
      ] },
      { kind: "steps", heading: "Serving a client in another timezone", items: [
        ["Set hours in your own zone", "For instance, weekday afternoons in Asia/Dubai or Asia/Kolkata."],
        ["Let the page convert", "A visitor in America/New_York sees those hours in their local time."],
        ["Mind clock changes", "Daylight saving shifts are handled from the stored timezone identifiers."],
        ["Add notice", "A minimum advance period avoids bookings that land while you sleep and start before you wake."],
      ] },
      { kind: "prose", heading: "Setting expectations with overseas clients", paragraphs: [
        "State the session length, language and cancellation terms plainly on your profile. A client far away cannot easily call to clarify, and a dispute across borders is slower to resolve than a local one. Tell them where the meeting link will arrive, and keep a buffer between calls in case one starts late because of connection trouble.",
      ] },
      { kind: "table", heading: "If a dollar checkout goes wrong", columns: ["Situation", "Sensible first step"], rows: [
        ["Client's card is declined", "Suggest they ask their issuer whether international charges are blocked"],
        ["Every dollar attempt fails", "Recheck that the account is allowed to collect USD"],
        ["Client queries a higher statement figure", "Point out that their bank sets any conversion or foreign charge"],
        ["Money lands in another currency", "Compare with the settlement terms you agreed with the provider"],
      ] },
      { kind: "list", heading: "On the record", intro: "A dollar booking is designed to keep:", items: [
        "The amount in cents with the USD code", "The gateway fee and net amount as reported", "Any refund in the same currency",
        "The transaction ID and timestamps needed to trace it later",
      ] },
      { kind: "prose", heading: "A hypothetical first overseas booking", paragraphs: [
        "A consultant in Bengaluru lists a $100 session after confirming that her account may charge it. A client in New York books a Tuesday morning slot, which falls in her evening. He pays at checkout, the signed notification confirms the booking and both receive the time in their own zone. Her records show the dollar amount; what reaches her bank depends on the settlement terms she agreed.",
      ] },
      { kind: "prose", heading: "Obligations when the client is abroad", paragraphs: [
        "Selling advice across a border can raise questions about tax, reporting of foreign receipts and whether your professional permissions extend to the client's location. BookACall stores what was charged but answers none of these. Take advice that matches your country and profession before the first overseas session.",
      ] },
    ],
    faqs: [
      ["Will my USD price track my rupee price?", "Not unless you enable conversion. By default each is entered independently."],
      ["What will the customer's bank charge them?", "That is set by their bank or card issuer, and BookACall cannot state it."],
      ["Is USD only useful for clients in the United States?", "No. You may offer it to any client your payment setup can lawfully and technically charge."],
      ["Can a client without a local phone number book?", "The booking form takes a mobile number with a country code. [Placeholder: any restrictions on supported countries]."],
    ],
    related: [P + "multiple-currency-payments", P + "paypal-integration", P + "revenue-settlement"],
  },
  "/payments/aed-consultation-payments": {
    title: "AED Consultation Payments", heading: "Dirham pricing for consultants and clients in the UAE",
    description: "Planned AED consultation payments on BookACall, covering dirham prices, UAE working hours, company settings and eligibility.",
    lead: "The UAE is one of the markets BookACall is designed with in view. Here is how a dirham-priced service is intended to work.",
    sections: [
      { kind: "steps", heading: "Publishing a dirham service", items: [
        ["Create the service", "Name it and choose which of the 15, 30 and 60 minute options to offer."],
        ["Enter AED amounts", "For example, a hypothetical AED 1,000 for a 60 minute executive consultation."],
        ["Set your week", "Working days and hours are yours to choose, in the Asia/Dubai timezone if you are based there."],
        ["Confirm collection", "Make sure the payment account behind your page can accept AED."],
      ] },
      { kind: "prose", heading: "Companies with a UAE entity", paragraphs: [
        "A company can have its own country, default currency, timezone and payment settings. A group with one entity in the UAE and another in India is intended to keep those configurations apart, with each administrator seeing only their own company.",
      ] },
      { kind: "prose", heading: "A hypothetical week with clients in two countries", paragraphs: [
        "Picture a Dubai adviser who opens late mornings for local executives and early evenings for clients in India. The clocks differ by an hour and a half, and each visitor is shown slots converted to their own time. She prices the same service in AED and INR, adds a buffer between calls and blocks UAE public holidays herself, since she decides which dates are unavailable.",
      ] },
      { kind: "table", heading: "What is decided and what is open", columns: ["Topic", "Status"], rows: [
        ["AED as a supported currency", "Part of the initial design"],
        ["Payment provider for AED", "[Placeholder: to be selected]"],
        ["Methods offered at checkout", "Depends on provider and account"],
        ["Tax treatment", "Seller's responsibility; take professional advice"],
      ] },
      { kind: "list", heading: "Points to settle with your finance contact", intro: "Raise these before the first dirham booking:", items: [
        "Which legal entity is selling the consultation", "Which bank account should receive AED",
        "What an invoice from that entity must show", "How refunds are approved and recorded",
        "Whether any licence or permit affects the service you intend to sell",
      ] },
      { kind: "cards", heading: "What a dirham client experiences", items: [
        ["Choosing", "They select AED and see the amount you entered, not a converted estimate."],
        ["Paying", "Checkout runs with the provider, and card data does not pass into BookACall's records."],
        ["Receiving", "A verified payment leads to a confirmation email and the meeting details."],
        ["Changing plans", "Rescheduling or cancelling follows your stated policy."],
      ] },
      { kind: "prose", heading: "Cancellations on a dirham booking", paragraphs: [
        "Write the cut-off in terms a client in another country can follow, for instance a number of hours before the start rather than a calendar day, which can differ between zones. Say whether anything is kept on late changes. Where money is returned, it should be recorded in AED against the original payment, and the time it takes to reach the client depends on the provider and their bank.",
      ] },
      { kind: "prose", heading: "Reading AED figures later", paragraphs: [
        "Dirham amounts are meant to be stored with their currency code and shown apart from rupee and dollar totals. When matching them to a bank statement, allow for deductions and for the settlement currency your arrangement actually uses.",
      ] },
    ],
    faqs: [
      ["Can one consultant price in AED and INR?", "Yes, by design, with a separate amount for each, provided the payment setup can accept both."],
      ["Are Friday and weekend hours fixed?", "No. You pick your own working days, breaks and holidays."],
      ["Will the booking page be in Arabic?", "Multiple languages are a future item for notification templates. [Placeholder: booking page language support]."],
      ["Can a visitor from outside the UAE pay in dirhams?", "Perhaps, if the payment account accepts their card for AED charges. Eligibility has to be confirmed rather than assumed."],
    ],
    related: [P + "multiple-currency-payments", P + "company-revenue-management", P + "stripe-integration"],
  },
  "/payments/payment-gateway-integration": {
    title: "Payment Gateway Integration", heading: "Connecting a gateway without locking into one",
    description: "How BookACall plans to connect payment gateways through one abstraction layer, and the criteria for choosing a provider.",
    lead: "This page is for administrators and technical evaluators asking what a gateway has to do to work with BookACall.",
    sections: [
      { kind: "list", heading: "What an adapter needs to provide", intro: "The planned provider layer expects a gateway to support:", items: [
        "Creating a payment for an exact amount and currency", "Hosted checkout or approved tokenisation",
        "Signed webhook notifications for outcomes", "A transaction ID that can be matched later",
        "Refunds, with partial refunds where the provider allows them",
      ] },
      { kind: "table", heading: "Selection criteria", columns: ["Criterion", "Question to answer"], rows: [
        ["Merchant country", "Can a business registered there open an account?"],
        ["Settlement currencies", "Which currencies can reach the bank account?"],
        ["Cross-border eligibility", "Can overseas customers be charged?"],
        ["Regulation", "Are approvals needed for the collection model?"],
      ] },
      { kind: "prose", heading: "Platform and company configuration", paragraphs: [
        "The platform administrator manages gateway integrations, and a company administrator configures company payment settings. For the first release the intended choices are a merchant account for each company or an approved central collection model.",
        "Razorpay, Stripe and PayPal are potential providers, alongside other regional options. None has been confirmed.",
      ] },
      { kind: "prose", heading: "What stays the same when providers differ", paragraphs: [
        "Whichever gateway sits behind a company, the booking rules should not change: payment comes before confirmation, an unverified message changes nothing, and each event takes effect once. Differences in payment methods, refund handling and settlement belong inside the adapter and the configuration, where they can be reviewed without touching how slots are protected.",
      ] },
      { kind: "steps", heading: "An evaluation sequence for your team", items: [
        ["Write the requirement", "List selling entities, customer countries and the currencies you need."],
        ["Shortlist providers", "Ask each directly about eligibility, methods and settlement for your case."],
        ["Pick a collection model", "Decide between company accounts and central collection before technical work."],
        ["Plan ownership", "Name who holds keys, who rotates them and who reads failed deliveries."],
        ["Define acceptance", "Agree which test scenarios must pass before real money is taken."],
      ] },
      { kind: "prose", heading: "A hypothetical two-entity requirement", paragraphs: [
        "A group sells rupee sessions through an Indian company and dirham sessions through a UAE one. Its evaluator should ask about each entity separately: a provider that suits one may not accept the other, and the design intends their payment configurations and records to stay apart.",
      ] },
      { kind: "cards", heading: "Keeping credentials safe", items: [
        ["Secrets storage", "Keys belong in environment or secrets management, never in source control."],
        ["Verify every event", "Each provider's webhook signature scheme has to be checked by its adapter."],
        ["Test before use", "Duplicate, delayed and failed events are cases to exercise before going live."],
        ["Mask in logs", "Sensitive values should be hidden wherever requests and errors are recorded."],
      ] },
      { kind: "table", heading: "Failure modes an integration must survive", columns: ["Event", "Expected platform response"], rows: [
        ["Provider is unreachable at checkout", "No booking is confirmed; the hold eventually lapses"],
        ["Notification arrives late", "Slot and booking are revalidated before any change"],
        ["Same notification repeats", "The first processing stands and later copies change nothing"],
        ["Amount differs from the booking", "Payment is set aside for a person to review"],
      ] },
    ],
    faqs: [
      ["Can two companies use different gateways?", "Different payment configurations per company are a design goal. Which providers can be chosen is not yet settled."],
      ["Can I plug in my own provider?", "The layer is meant to allow more providers, but each needs an adapter to be built. [Placeholder: process for requests]."],
      ["Does the platform hold card details between gateways?", "No card numbers or CVV are stored, so there is no card vault of its own to move."],
      ["Is there documentation to review now?", "Payment gateway documentation is a planned deliverable. [Placeholder: availability of gateway documentation]."],
    ],
    related: [P + "razorpay-integration", P + "stripe-integration", "/business/company-payment-configuration"],
  },
  "/payments/razorpay-integration": {
    title: "Razorpay Integration", heading: "Razorpay as a candidate for rupee collection",
    description: "Razorpay is a potential, unconfirmed BookACall payment provider. See what would need checking for consultation payments.",
    lead: "If your company already uses Razorpay, you will want to know what a connection would have to cover and what is still undecided.",
    notice: providerNotice("Razorpay"),
    sections: [
      { kind: "steps", heading: "How a connected booking would run", intro: "This is the intended pattern, subject to the provider being adopted.", items: [
        ["Create the payment", "BookACall would request the booking amount from the company's configured account."],
        ["Customer pays on checkout", "Sensitive card data would stay with the provider."],
        ["Receive the webhook", "The signature would be verified against the raw message."],
        ["Confirm or set aside", "A matching capture confirms; a mismatched amount goes to review."],
      ] },
      { kind: "prose", heading: "What would stay under BookACall's control", paragraphs: [
        "A gateway reports on money; it does not decide who owns a time slot. If a rupee capture arrived for a slot already given to another customer, the booking rules would call for a refund, whatever the provider's own screen showed as successful. Your support staff would need to look at both records to explain it to the customer.",
      ] },
      { kind: "list", heading: "To verify with Razorpay directly", intro: "BookACall does not state the provider's terms. Ask about:", items: [
        "Eligibility of your business and its country", "Currencies you may collect and settle",
        "International card acceptance", "Which methods, such as UPI or net banking, your account can offer",
        "Charges, settlement timing and refund conditions",
      ] },
      { kind: "table", heading: "Division of responsibility if adopted", columns: ["Matter", "Where it would sit"], rows: [
        ["Which methods appear at checkout", "Your Razorpay account and its settings"],
        ["Whether the slot is still free", "BookACall's booking records"],
        ["Money reaching a bank account", "The arrangement between the account holder and the provider"],
        ["Cancellation terms shown to customers", "The consultant or company policy"],
        ["Tax and invoicing duties", "The seller, with professional advice"],
      ] },
      { kind: "cards", heading: "A company account, not a personal shortcut", items: [
        ["Per company", "The first release assumes a configured merchant account for each company, or approved central collection."],
        ["Independent consultants", "Which account would take their money depends on the settlement model agreed."],
        ["Employees", "Fees would normally reach the company account, with any internal share handled by the company."],
      ] },
      { kind: "prose", heading: "A hypothetical rupee refund", paragraphs: [
        "A customer cancels inside the window your policy allows. The booking would move to awaiting refund, the request would go to the account that collected the money, and the status would change only after a verified result. If the provider could not return it by the original method, your team would need a documented way to follow up with the customer.",
      ] },
      { kind: "prose", heading: "If you are planning ahead", paragraphs: [
        "Do not build a launch date around this connector. Keep your account verification current if you already have one, and decide who in your company would own the keys and handle disputes. [Placeholder: confirmation of whether Razorpay will be supported].",
      ] },
      { kind: "list", heading: "Tell us what you depend on", intro: "If this provider matters to your decision, note these so you can raise them when asked:", items: [
        "The rupee methods your customers use most", "Whether any clients pay from outside India",
        "How you currently issue refunds", "Reports your finance team expects each month",
      ] },
    ],
    faqs: [
      ["Can I connect my Razorpay account now?", "No. The product is in development and no gateway has been confirmed."],
      ["Would consultants be paid out individually?", "Do not assume so. Individual payouts need provider approval and regulatory onboarding."],
      ["Is Razorpay only being considered for India?", "No scope has been set. Eligibility by country and currency has to be confirmed with the provider."],
      ["Could existing payment links be imported?", "Importing past links or transactions is not described in the design, so do not plan on it."],
    ],
    related: [P + "payment-gateway-integration", P + "inr-consultation-payments", "/integrations/razorpay"],
  },
  "/payments/stripe-integration": {
    title: "Stripe Integration", heading: "What a Stripe connection would need to settle",
    description: "Stripe is a potential, unconfirmed BookACall payment provider. Review checkout, webhook and settlement questions to resolve.",
    lead: "Stripe appears on the list of potential providers. The useful question today is which design decisions a connection would depend on.",
    notice: providerNotice("Stripe"),
    sections: [
      { kind: "table", heading: "Booking needs and open points", columns: ["BookACall needs", "To be confirmed for this provider"], rows: [
        ["Payment tied to one booking", "How the booking reference travels with the transaction"],
        ["Trusted outcome messages", "Signature verification and event types to subscribe to"],
        ["Refunds from the dashboard", "Full and partial refund behaviour"],
        ["Money reaching the right party", "Collection model and any connected account approval"],
      ] },
      { kind: "prose", heading: "Marketplace-style revenue", paragraphs: [
        "One settlement model in the design has consultants receive revenue through an approved marketplace or connected account arrangement. That is not part of the assumed first release, and it would require the provider's approval and regulatory onboarding whichever provider is involved.",
      ] },
      { kind: "prose", heading: "Questions your developers may raise", paragraphs: [
        "Expect them to ask how test transactions would be kept apart from live ones, where webhook secrets are stored, and how a failed delivery is investigated. The design answers part of this: secrets stay out of source control and events are verified and processed idempotently. Provider-specific details would be documented only if the connector is built. [Placeholder: payment gateway documentation].",
      ] },
      { kind: "cards", heading: "Preparing as a company", items: [
        ["Check eligibility", "Confirm with Stripe that your merchant country and business type are accepted."],
        ["List your currencies", "Note whether you need INR, AED, USD or all three, then verify each."],
        ["Name an owner", "Decide who manages credentials, refunds and disputes."],
        ["Plan the books", "Agree with finance how provider records would be matched to bookings."],
      ] },
      { kind: "steps", heading: "How a refund would be expected to travel", intro: "A design outline, to be verified if the connector exists:", items: [
        ["Decision", "A cancellation, a goodwill choice or an unservable payment creates the need."],
        ["Pending", "The booking is marked as awaiting its refund."],
        ["Provider processes", "The request goes to the account that took the money."],
        ["Verified update", "A checked notification moves the booking to refunded or partially refunded."],
      ] },
      { kind: "list", heading: "Assumptions to avoid", intro: "Listing a provider as a candidate does not mean any of these:", items: [
        "That your existing account will qualify", "That all three launch currencies can be collected or settled",
        "That consultants can be paid automatically", "That setup will be self-service on day one",
        "That it will be available in the first release",
      ] },
      { kind: "prose", heading: "A hypothetical duplicate delivery", paragraphs: [
        "Imagine the connector exists and the same success event reaches the server twice, a few seconds apart. The first, once its signature checks out, would confirm the booking and start meeting creation. The second would be recognised and ignored, so the customer would not receive two meeting links and the books would show one payment.",
      ] },
      { kind: "prose", heading: "While the choice is open", paragraphs: [
        "A company comparing options can still do useful work: write down customer countries, expected currencies and the settlement model it prefers. Those facts are the stated basis for choosing a gateway, and they apply equally if a different provider is selected.",
      ] },
    ],
    faqs: [
      ["Is Stripe the default gateway?", "There is no confirmed default. The choice depends on country, currencies, eligibility and regulation."],
      ["Will card numbers pass through BookACall?", "The design relies on hosted checkout or approved tokenisation and never stores card details or CVV."],
      ["Could a company switch to Stripe later?", "The abstraction layer is meant to make adding providers easier, though past transactions would remain with whoever processed them."],
      ["Would Stripe also bill platform subscriptions?", "That has not been decided. [Placeholder: provider used for platform subscription billing]."],
    ],
    related: [P + "payment-gateway-integration", P + "revenue-settlement", P + "payment-security"],
  },
  "/payments/paypal-integration": {
    title: "PayPal Integration", heading: "PayPal for international consultation clients",
    description: "PayPal is a potential, unconfirmed BookACall payment provider. Points to weigh if your clients ask to pay with it.",
    lead: "Overseas clients sometimes ask whether they can pay with PayPal. For BookACall the answer is not yet decided.",
    notice: providerNotice("PayPal"),
    sections: [
      { kind: "cards", heading: "What a client would care about", items: [
        ["A familiar checkout", "Paying through a provider they may already use, if it were offered."],
        ["A clear amount", "The same currency and figure shown on the booking review step."],
        ["A confirmed time", "Confirmation only once the platform has verified the outcome."],
        ["A way back", "Refunds handled under the policy they accepted when booking."],
      ] },
      { kind: "prose", heading: "Pending and delayed outcomes", paragraphs: [
        "Any provider can report a result later than the customer expects. If a capture arrived after the slot hold had expired, BookACall's rule is to confirm only if the booking can still be confirmed and the time is still free, and otherwise to send the money back. A connector for this provider would have to feed that rule with verified events.",
      ] },
      { kind: "list", heading: "Questions to resolve first", intro: "Ask the provider about your own account:", items: [
        "Whether it can receive payments for consultation services", "Which of INR, AED and USD it can collect for you",
        "How withdrawals to your bank work", "How disputes and refunds are handled",
      ] },
      { kind: "prose", heading: "Should demand for PayPal change your plans?", paragraphs: [
        "If many of your clients rely on one payment method, treat that as a requirement to raise early and not as an assumption. Record which countries they are in and which currencies they expect to use. That information helps decide whether any single provider covers them or whether another option is needed.",
      ] },
      { kind: "table", heading: "A hypothetical demand check", intro: "Sort the requests you receive before drawing conclusions.", columns: ["What the client says", "What it may really need"], rows: [
        ["I only pay by PayPal", "A firm requirement to note, with their country"],
        ["My card failed on a foreign site", "International card acceptance, whoever provides it"],
        ["I want to pay in dollars", "A USD price and an account able to collect it"],
        ["My company needs paperwork", "Invoices or receipts rather than a particular provider"],
      ] },
      { kind: "steps", heading: "Answering a client today", items: [
        ["Be straight", "Say BookACall is still in development and no provider is chosen."],
        ["Avoid promises", "Do not tell them a method or date you cannot stand behind."],
        ["Record the request", "Keep country, currency and preferred method together."],
        ["Revisit later", "Check the confirmed provider list once one is published."],
      ] },
      { kind: "list", heading: "Details to keep with each request", intro: "A short note per client makes the demand measurable:", items: [
        "Country the client pays from", "Currency they expect to see", "Why other methods do not work for them",
        "How often they would book",
      ] },
      { kind: "prose", heading: "Why money sent outside the flow is different", paragraphs: [
        "A transfer made directly to a consultant is invisible to the booking system. It would not hold a slot, confirm an appointment, create a meeting link or appear in payment reports, and any refund would be a private matter between the two of you. The design ties confirmation to payments it can verify.",
      ] },
    ],
    faqs: [
      ["Can I add my PayPal email to receive bookings money?", "No such feature is available. The payment provider has not been confirmed."],
      ["What should I offer international clients meanwhile?", "BookACall is not yet in service, so use whatever lawful arrangement you already have."],
      ["Would PayPal replace card payments?", "No such choice has been made. Several providers are listed as possibilities behind one common layer."],
      ["Could one company use PayPal and another not?", "Separate payment configurations per company are intended, but which providers can be configured is still open."],
    ],
    related: [P + "payment-gateway-integration", P + "usd-consultation-payments", "/integrations/paypal"],
  },
  "/payments/payment-confirmation": {
    title: "Payment Confirmation", heading: "When does a booking count as confirmed?",
    description: "BookACall is designed to confirm bookings only after verifying payment on the server, even if the webhook arrives late.",
    lead: "Confirmation is the moment a held slot becomes a real appointment. It depends on evidence, not on what a browser shows.",
    sections: [
      { kind: "table", heading: "Outcomes when a payment is captured", columns: ["Situation", "Decision"], rows: [
        ["Booking awaiting payment, amount matches, slot free", "Confirm"],
        ["Already confirmed, rescheduled or completed", "No change"],
        ["Event seen before", "No change"],
        ["Amount or currency differs", "Review"],
        ["Booking was cancelled", "Refund"],
        ["Slot taken by someone else", "Refund"],
      ] },
      { kind: "prose", heading: "The late webhook", paragraphs: [
        "Suppose a hypothetical customer pays, but the notification is delayed past the hold timeout and the booking shows as expired. If the time is still free, it can still be confirmed. If another person now holds it, the money is marked for refund rather than creating a double booking. The same recovery is possible after an earlier failed attempt on that booking.",
      ] },
      { kind: "prose", heading: "What the customer should see while waiting", paragraphs: [
        "Between paying and verification there can be a short gap. The honest message during it is that payment is being checked, with the booking reference visible, instead of a premature promise. Clear payment status is one of the design requirements, so a waiting booking, a confirmed one and one marked for refund should be easy to tell apart.",
      ] },
      { kind: "steps", heading: "After confirmation", items: [
        ["Create the meeting", "Google Meet, Zoom or the consultant's manual link."],
        ["Notify both parties", "Payment and booking confirmation by email, with meeting details."],
        ["Schedule reminders", "Reminders are planned at 24 hours, 1 hour and 15 minutes for customers."],
        ["Retry if needed", "A meeting creation failure leaves the booking confirmed while the system tries again."],
      ] },
      { kind: "cards", heading: "Who learns what", items: [
        ["Customer", "Receipt of payment, the confirmed time in their timezone and how to join."],
        ["Consultant", "A new booking notice and a payment received notice, with the topic the customer described."],
        ["Company administrator", "Payment status appears in company reporting, within that company only."],
        ["Connected systems", "A booking or payment webhook event can inform software that subscribes to it."],
      ] },
      { kind: "list", heading: "Things that do not confirm a booking", intro: "None of these is proof on its own:", items: [
        "A success page open in the browser", "A screenshot of a banking app", "An email from the customer saying they paid",
        "A slot that is merely being held", "A notification whose signature fails to verify",
      ] },
      { kind: "prose", heading: "If a customer says they paid but nothing happened", paragraphs: [
        "Start from the booking reference and look for a recorded transaction. If the provider shows a capture that the platform has not processed, the problem is delivery of the notification, and it should be investigated rather than overridden by hand. If neither side shows money, the attempt did not complete and the customer can safely start again.",
      ] },
      { kind: "prose", heading: "Confirmed bookings can still change", paragraphs: [
        "Confirmation settles that the money matched and the time was free. Later the session may be rescheduled, which checks availability again, or cancelled, which raises the separate question of a refund. After the appointment it can be marked completed or no show.",
      ] },
    ],
    faqs: [
      ["I saw a success page but got no email. Am I booked?", "Not necessarily. Open your secure booking link to see the status, and avoid paying twice until you have checked."],
      ["Does a missing meeting link cancel the booking?", "No. It stays confirmed with meeting generation pending, and administrators are alerted if it stays unresolved."],
      ["Can a consultant confirm a payment by hand?", "The rule is that a booking cannot be confirmed without verified payment. [Placeholder: handling of payments under review]."],
      ["Will rescheduling ask for payment again?", "A move revalidates the new time. [Placeholder: whether any price difference or fee applies on rescheduling]."],
    ],
    related: [P + "payment-failure-management", P + "payment-processing", "/marketing/how-bookacall-works"],
  },
  "/payments/payment-failure-management": {
    title: "Payment Failure Management", heading: "When a payment does not go through",
    description: "How BookACall is designed to treat declined, abandoned, delayed and mismatched payments without losing track of the slot.",
    lead: "Failures are ordinary: a card is declined, a tab is closed, a bank page times out. Each needs a known next state.",
    sections: [
      { kind: "cards", heading: "Four different problems", items: [
        ["Declined", "The booking can be marked Payment Failed and moved back to Payment Pending for another attempt."],
        ["Abandoned", "No payment arrives; the hold times out and the time is released."],
        ["Delayed", "Money is reported late and is checked against the current slot before anything is confirmed."],
        ["Mismatched", "The captured amount or currency is not what was expected, so a person needs to review it."],
      ] },
      { kind: "prose", heading: "The success page trap", paragraphs: [
        "A customer whose payment failed may still land on, or revisit, the success address. That visit confirms nothing. The booking status comes from the server's verified records, so the page is meant to show the true state.",
      ] },
      { kind: "steps", heading: "Advice for a customer retrying", items: [
        ["Check email and the booking link", "A late confirmation may already be there."],
        ["Check your bank or card activity", "See whether money actually left."],
        ["Retry once", "Choose the slot again if the hold has lapsed."],
        ["Ask for help", "Quote the booking reference. [Placeholder: support contact]."],
      ] },
      { kind: "list", heading: "What a consultant or admin can look at", intro: "When a customer says they were charged but have no booking:", items: [
        "The booking reference and its current status", "The provider's transaction ID", "Whether a signed notification was received",
        "Whether a refund is pending or complete",
      ] },
      { kind: "table", heading: "Working a complaint", columns: ["What you find", "Next action"], rows: [
        ["No capture recorded and none at the provider", "Explain that nothing was taken and invite a new attempt"],
        ["Capture at the provider, no notification received", "Investigate webhook delivery before changing anything"],
        ["Capture marked for review", "Compare expected and received amounts, then decide"],
        ["Refund already pending", "Tell the customer it is in progress and where to follow it"],
      ] },
      { kind: "prose", heading: "Reducing avoidable failures", paragraphs: [
        "Some failures come from the setup and not from the customer. A currency the account cannot collect, or a method unavailable in the customer's country, will fail every time. Consultants who notice repeated drop-offs for one currency should check eligibility before changing their price or blaming demand.",
      ] },
      { kind: "list", heading: "Setup checks after repeated failures", intro: "Before contacting customers, confirm that:", items: [
        "The account is eligible for the currency being priced", "The payment methods your customers rely on are enabled",
        "Provider notifications are reaching the server and passing verification", "The payment timeout leaves realistic time to approve a payment",
        "Failure messages tell the customer what to do next",
      ] },
      { kind: "prose", heading: "A hypothetical double attempt", paragraphs: [
        "A customer's first card is declined, so she tries a second one while the time is still held, and it succeeds. The booking returns to awaiting payment and is then confirmed by the verified capture. Should an old failure notice arrive afterwards, it should not undo a confirmed appointment, because the current state is checked before any event is applied.",
      ] },
    ],
    faqs: [
      ["Is the slot kept after a decline?", "Only within the hold rules. It is not reserved indefinitely, and it may be offered to others once released."],
      ["Will I be charged twice for refreshing checkout?", "Duplicate payment prevention is a requirement, and repeated events are processed once."],
      ["Does a failed attempt notify the consultant?", "A failed payment is not a booking. [Placeholder: whether consultants are told about failed attempts]."],
      ["Why was my card declined?", "The reason is decided by the card issuer or provider. Ask them, since the booking system may not be told the detail."],
    ],
    related: [P + "payment-confirmation", P + "payment-refunds", "/trust-and-support/troubleshooting"],
  },
  "/payments/payment-refunds": {
    title: "Payment Refunds", heading: "Refunds, tracked separately from cancellations",
    description: "How BookACall plans to handle consultation refunds: policies, status changes, notifications and administrator review.",
    lead: "Cancelling a booking and returning money are two different events. BookACall is designed to record each on its own.",
    sections: [
      { kind: "prose", heading: "Why they are separate", paragraphs: [
        "A booking might be cancelled with no money due back under the policy. A completed or no-show booking might still be refunded as a goodwill decision. Treating the two as one would hide what actually happened.",
      ] },
      { kind: "steps", heading: "Path of a refund", items: [
        ["A refund becomes due", "From a cancellation, a decision after the call, or a payment that cannot be honoured."],
        ["Status: Refund Pending", "The request is recorded while the provider processes it."],
        ["Status: Refunded or Partially Refunded", "Updated according to how much was returned."],
        ["Customer is told", "A refund confirmation is among the planned notifications."],
      ] },
      { kind: "prose", heading: "Refunds the system itself calls for", paragraphs: [
        "Not every refund is a human decision. If money is captured for a booking that has closed, or for a time that another customer now holds, the correct result is to return it. The customer in that position needs a plain explanation: the payment arrived, the appointment could not be given, and the money is going back.",
      ] },
      { kind: "cards", heading: "Writing a policy customers understand", items: [
        ["State the cut-off", "For example, a hypothetical rule that changes are accepted until 24 hours before the call."],
        ["Cover your own cancellations", "Say what happens if you are the one who cannot attend."],
        ["Cover no-shows", "Make clear whether anything is returned."],
        ["Mention fees", "Say whether a booking fee is included in refunds."],
      ] },
      { kind: "table", heading: "Hypothetical decisions under one policy", intro: "Assume full refunds up to a day ahead and none after.", columns: ["Event", "Outcome under that wording"], rows: [
        ["Customer cancels three days before", "Full amount goes into the refund process"],
        ["Customer cancels an hour before", "Booking is cancelled; money is retained"],
        ["Consultant cannot attend", "Needs its own clause, or customers will assume a return"],
        ["Customer does not appear", "Marked no show; any goodwill return is a separate decision"],
      ] },
      { kind: "list", heading: "Offer a move before a return", intro: "Rescheduling can solve the problem without money changing hands, if you decide:", items: [
        "How close to the start a move is still accepted", "How many times one booking may be moved",
        "Whether a new time must fall within a certain window", "What happens if no suitable slot exists",
      ] },
      { kind: "list", heading: "Checks before approving a return", intro: "Whoever approves should confirm:", items: [
        "The booking and transaction reference match", "Money was actually captured", "No earlier refund already covers it",
        "The policy accepted at booking supports the decision, or the exception is noted", "The person approving has permission to do so",
        "Any internal share or commission affected has been flagged to finance",
      ] },
      { kind: "prose", heading: "Answering the customer", paragraphs: [
        "Say what was returned, why, and that arrival time depends on the payment route. Keep the booking reference in the message so both sides can find the same record, and check the status before promising that anything is complete.",
      ] },
    ],
    faqs: [
      ["How long does money take to arrive?", "It depends on the provider, bank and payment method, so no timeframe is stated here."],
      ["Who handles a disputed refund?", "The platform administrator's duties include managing disputes and refund requests. [Placeholder: escalation process]."],
      ["Can a fully refunded booking be refunded again?", "No. Refunded is a final status in the booking rules."],
      ["Where does a returned amount go?", "Normally back through the provider that took the payment. Whether it reaches the same card or account depends on that provider and method."],
      ["Does every cancellation trigger a refund?","Not necessarily. The configured cancellation and refund policy decides what, if anything, is due."],
    ],
    related: [P + "partial-refunds", P + "payment-failure-management", P + "revenue-settlement"],
  },
  "/payments/partial-refunds": {
    title: "Partial Refunds", heading: "Returning part of a consultation fee",
    description: "When a partial refund makes sense, how BookACall is designed to record it, and the limits set by the payment provider.",
    lead: "Sometimes all or nothing is the wrong answer. A call ran short, or your policy keeps a portion for late cancellations.",
    sections: [
      { kind: "table", heading: "Illustrative situations", intro: "Examples to think through, not rules the platform imposes.", columns: ["What happened", "One possible response"], rows: [
        ["A 60 minute call ended at 30 because the consultant had to leave", "Return a share of the fee"],
        ["Customer cancelled after your cut-off", "Keep a portion as your policy states"],
        ["A booking fee is non-refundable in your terms", "Return the consultation price only"],
      ] },
      { kind: "prose", heading: "How the record changes", paragraphs: [
        "The booking goes to Refund Pending, then Partially Refunded once part of the money is returned. A further refund can be raised from that state, moving it back to pending. The original payment amount stays as it was, and each refund is meant to be tracked against it, so you can see paid, returned and remaining.",
      ] },
      { kind: "steps", heading: "Working out the figure", intro: "A hypothetical case: a ₹6,000 session of 60 minutes ends halfway because of the consultant.", items: [
        ["Start from what was paid", "Use the booking's own amount, not today's price list."],
        ["Set aside exclusions", "Remove anything your terms say is not returnable."],
        ["Apply your rule", "If your rule is time not delivered, half of the session price would be ₹3,000."],
        ["Record the reason", "Note why, so the next person to look can follow the arithmetic."],
        ["Tell the customer", "State the amount returned and the amount kept."],
      ] },
      { kind: "list", heading: "Check before issuing one", intro: "A short list prevents mistakes:", items: [
        "The provider and payment method support partial refunds", "The total returned will not exceed what was paid",
        "The refund is in the original currency", "The customer knows the amount and reason",
        "Your invoice or tax records are adjusted as your adviser recommends",
      ] },
      { kind: "prose", heading: "Explaining the amount", paragraphs: [
        "A partial refund invites the question of how the figure was reached. Write the calculation in one sentence the customer can check, such as the share of the session not delivered or the portion kept under a stated late cancellation term. Agree in advance who in your team may approve it.",
      ] },
      { kind: "cards", heading: "Knock-on effects", items: [
        ["Net revenue", "Earlier totals for that booking overstate what was kept once part is returned."],
        ["Commission", "Whether a platform share is also reduced depends on the commission terms."],
        ["Reporting period", "The return may fall in a later month than the original sale."],
        ["Reconciliation", "The provider listing will show a second entry to match to the same booking."],
      ] },
      { kind: "prose", heading: "Two returns on one booking", paragraphs: [
        "Suppose a quarter of a fee is returned for a late start, and a week later the consultant agrees to give back another quarter. Check what is still unrefunded before raising the second request, and keep both reasons on record so the total can be explained.",
      ] },
      { kind: "prose", heading: "When a full refund is simpler", paragraphs: [
        "If the amount kept would be small, or if you cannot justify it from wording the customer saw before paying, returning everything may cost less than the argument. That is a business judgement the platform leaves to you.",
      ] },
    ],
    faqs: [
      ["Are partial refunds always possible?", "No. The requirement is to support them where the provider does."],
      ["Does a partial refund reopen the slot?", "Money and calendar are handled separately. Cancelling the appointment is its own action."],
      ["Can a partially refunded booking later be refunded in full?", "The remaining amount can go through another refund, after which the status can become Refunded."],
      ["Can the customer choose the amount?", "The amount follows your policy and the decision of whoever is authorised. A customer can ask, but does not set it."],
    ],
    related: [P + "payment-refunds", P + "invoice-generation", P + "payment-reports"],
  },
  "/payments/payment-reconciliation": {
    title: "Payment Reconciliation", heading: "Matching bookings to money received",
    description: "How BookACall is designed to help finance teams match bookings, provider transactions, fees, refunds and settlements.",
    lead: "Finance teams need to prove that each rupee, dirham or dollar belongs to a booking, and that each paid booking has its money.",
    sections: [
      { kind: "table", heading: "Fields to match on", columns: ["Platform record", "Compare against"], rows: [
        ["Gateway transaction ID", "The provider's transaction listing"],
        ["Amount and currency", "The captured value"],
        ["Gateway fee and net amount", "The deductions shown in the settlement"],
        ["Refund details", "The provider's refund entries"],
        ["Transaction timestamps", "The statement period, allowing for timezone"],
      ] },
      { kind: "steps", heading: "A month-end routine", items: [
        ["Fix the period", "Use the previous month filter or a custom date range."],
        ["Export", "Reports are planned in CSV, Excel and PDF."],
        ["Match by transaction ID", "Work one currency at a time."],
        ["Investigate leftovers", "Record the explanation for each unmatched line."],
      ] },
      { kind: "list", heading: "Exceptions worth a queue", intro: "These are the cases that rarely balance by themselves:", items: [
        "A capture whose amount differs from the booking price", "Money received for a closed booking and awaiting refund",
        "A confirmed booking with no matching settlement entry yet", "A provider entry with no booking reference",
        "A refund requested but not completed",
      ] },
      { kind: "prose", heading: "Timestamps and cut-offs", paragraphs: [
        "Times are stored in UTC with the relevant timezone identifiers. A late-evening payment in India or the UAE can fall on a different UTC date, so agree which clock your books follow before closing.",
      ] },
      { kind: "prose", heading: "When the numbers differ for good reasons", paragraphs: [
        "A bank deposit may group many transactions and arrive net of charges, so it rarely equals any one booking. Refunds can fall in a later period than the sale they reverse. Keep a note of these timing differences instead of editing records to force a match, and ask your accountant how to carry them between periods.",
      ] },
      { kind: "table", heading: "A hypothetical unmatched line", intro: "How a reviewer might narrow down one leftover.", columns: ["Observation", "Likely explanation to test"], rows: [
        ["Provider shows money, booking says expired", "A late capture that should be confirmed or returned"],
        ["Booking shows refunded, provider list does not", "The refund appears in a different statement period"],
        ["Two provider entries, one booking", "A second charge that needs checking and possibly returning"],
        ["Totals differ by a small sum", "Fees or tax deducted before the deposit"],
      ] },
      { kind: "list", heading: "What to record when closing a period", intro: "A close note that someone else can follow includes:", items: [
        "The date range and the clock used to define it", "Opening unmatched items carried from the last close",
        "Totals matched in each currency", "Every remaining exception with an owner and a next action",
        "Who prepared the close and who reviewed it",
      ] },
      { kind: "cards", heading: "Habits that keep it manageable", items: [
        ["Close often", "A weekly pass leaves fewer mysteries than a quarterly one."],
        ["Separate duties", "Where possible, let someone other than the person issuing refunds check them."],
        ["Keep evidence", "File the exports used for each close along with the notes."],
      ] },
    ],
    faqs: [
      ["Will it reconcile with my bank automatically?", "Automatic bank matching is not described in the design. Plan on comparing exports yourself."],
      ["Does it replace accounting software?", "No. It is meant to supply accurate booking and payment records. [Placeholder: accounting integrations, if any]."],
      ["How often should we reconcile?", "No schedule is imposed. Pick one that matches your volume, and always complete a close before relying on a period's figures."],
      ["Who should run reconciliation in a company?","Usually whoever holds the company admin role together with finance, since reports are limited by role and company."],
      ["What if the central platform collects the money?", "Then amounts owed to each company or consultant must be tracked onward. [Placeholder: settlement statements provided under central collection]."],
    ],
    related: [P + "payment-reports", P + "revenue-settlement", P + "payment-processing"],
  },
  "/payments/consultation-revenue": {
    title: "Consultation Revenue", heading: "Understanding what your consultations bring in",
    description: "The difference between price, gross payment, fees, tax, refunds and net revenue for consultations booked through BookACall.",
    lead: "The number on your service page is not necessarily the number you keep. It helps to name each step between the two.",
    sections: [
      { kind: "table", heading: "From price to net", intro: "Terms only; no rates are implied.", columns: ["Term", "Meaning"], rows: [
        ["Price", "What you set for a service and duration"],
        ["Payment amount", "What the customer paid, including any booking fee or discount"],
        ["Tax amount", "The part recorded as tax"],
        ["Gateway fee", "The provider's charge"],
        ["Commission or platform fee", "Any share the platform model applies"],
        ["Net amount", "What remains after deductions"],
        ["Refunds", "Money returned, tracked separately"],
      ] },
      { kind: "prose", heading: "Confirmed is not the same as delivered", paragraphs: [
        "Money may arrive weeks before the call. Until the session happens, it could still be rescheduled, cancelled or refunded. When planning, you may want to view upcoming paid bookings apart from completed ones. How revenue is recognised in your accounts is a question for your accountant.",
      ] },
      { kind: "steps", heading: "Reading a month in order", items: [
        ["Count what was paid", "Total payments for the period, one currency at a time."],
        ["Subtract returns", "Take off refunds, including partial ones."],
        ["Note deductions", "List fees, tax and any commission separately so none is counted twice."],
        ["Split by status", "Separate sessions delivered from those still ahead."],
      ] },
      { kind: "prose", heading: "A hypothetical comparison", paragraphs: [
        "Imagine two consultants with the same total for a month. One ran many short calls, the other a few long strategy sessions. Their preparation time, cancellation exposure and free hours differ a great deal. Looking at revenue together with the number and length of sessions gives a fairer picture than the total alone.",
      ] },
      { kind: "cards", heading: "Questions your records can answer", items: [
        ["Which services sell?", "Most popular services appear on the planned dashboards."],
        ["Which lengths?", "Compare the 15, 30 and 60 minute options before changing prices."],
        ["Which currencies?", "Read each currency's total on its own."],
        ["How much is lost?", "Cancellations beside refunds show where booked money did not stay."],
      ] },
      { kind: "list", heading: "What a total leaves out", intro: "Revenue figures do not measure these:", items: [
        "Time spent preparing and following up", "Costs of your own tools, workspace or staff",
        "Tax you will owe beyond any amount recorded", "Sessions a client wanted but could not find a slot for",
        "Money not yet transferred to you under the settlement arrangement",
      ] },
      { kind: "prose", heading: "One booking, followed through", paragraphs: [
        "Take a hypothetical ₹10,000 session paid in March and held in April. March shows the money received. April is when the work happens. If the customer is refunded half in May, the original payment stays on record and the return appears separately, so each month can be explained without rewriting an earlier one.",
      ] },
      { kind: "prose", heading: "Gross figures and decisions", paragraphs: [
        "Use the net view when deciding whether a service is worth offering, and the gross view when matching customer charges. Mixing them in one comparison, for instance this month gross against last month net, produces a trend that does not exist.",
      ] },
    ],
    faqs: [
      ["Can BookACall predict my income?", "No. It reports what was booked and paid and makes no earnings promise."],
      ["Who actually receives the revenue?", "That depends on the settlement model: the company, the central platform, or a consultant through an approved arrangement."],
      ["Does revenue include cancelled bookings?", "Check refunds and status. A cancelled booking may still hold money if the policy does not return it."],
      ["Can I see revenue by service?", "Popular services are a planned dashboard view. [Placeholder: whether money totals are broken down per service]."],
      ["Is a discount shown as a loss?","A booking keeps its original pricing details. [Placeholder: how discounts appear in revenue views]."],
    ],
    related: [P + "consultant-earnings", P + "revenue-settlement", "/features/consultation-revenue-analytics"],
  },
  "/payments/earnings-dashboard": {
    title: "Earnings Dashboard", heading: "The consultant's money view",
    description: "What the planned BookACall consultant dashboard shows: revenue, pending payments, upcoming bookings and popular services.",
    lead: "Open it between calls to answer quick questions: what has come in, what is still pending, and what is next.",
    sections: [
      { kind: "cards", heading: "Panels in the design", items: [
        ["Total revenue", "Money linked to your consultations for the chosen period."],
        ["Pending payments", "Bookings where payment has not yet completed."],
        ["Upcoming and completed", "Sessions ahead and sessions done."],
        ["Cancellations", "Cancelled bookings, to read alongside refunds."],
        ["Popular services", "Which offers customers choose."],
        ["Average rating", "Drawn from customer feedback."],
      ] },
      { kind: "list", heading: "Date ranges", intro: "Filters planned for analytics:", items: [
        "Today and yesterday", "Last 7 days and last 30 days", "This month and previous month", "A custom range",
      ] },
      { kind: "prose", heading: "Reading it carefully", paragraphs: [
        "A pending payment is not income: the customer may never finish checkout, in which case the booking expires. A revenue total is also not a payout. If your company or the central platform collects the money, ask your administrator how and when your share is handled.",
        "Your dashboard is intended to show your own consultations and customers, within the permissions your company sets.",
      ] },
      { kind: "table", heading: "Quick questions and the panel to open", columns: ["You wonder", "Look at"], rows: [
        ["Is anyone stuck at checkout?", "Pending payments"],
        ["How full is the coming week?", "Upcoming bookings"],
        ["Are people dropping out?", "Cancellations for the last 30 days"],
        ["Which offer should I describe better?", "Services that rarely appear among the popular ones"],
        ["How did last month close?", "Total revenue with the previous month filter"],
      ] },
      { kind: "steps", heading: "A weekly check worth doing", items: [
        ["Scan upcoming bookings", "Confirm meeting links exist and nothing clashes with your plans."],
        ["Review cancellations", "See whether a particular time or service is often dropped."],
        ["Look at popular services", "Decide whether the hours you open match what people actually buy."],
      ] },
      { kind: "prose", heading: "A hypothetical Monday", paragraphs: [
        "A consultant opens the dashboard and sees revenue up on the last 7 days but two cancellations. Before celebrating, she checks whether either cancellation led to a refund that is still pending, and whether the higher total came from one long session. She then notices a booking waiting for its meeting link and follows it up before the client has to ask.",
      ] },
      { kind: "table", heading: "When a figure looks wrong", columns: ["Symptom", "First thing to check"], rows: [
        ["Revenue lower than expected", "The selected date range, then any refunds inside it"],
        ["A booking you remember is missing", "Whether it belongs to a different profile or company"],
        ["Pending count keeps rising", "Whether checkouts are failing for one currency or method"],
        ["Completed sessions look short", "Whether past appointments still await a final status"],
      ] },
      { kind: "prose", heading: "Using ratings next to money", paragraphs: [
        "The average rating sits well beside revenue because the two can move apart. A busy month with weaker feedback is worth a look at how much time you left between calls. With only a handful of responses, read the comments rather than the average.",
      ] },
      { kind: "list", heading: "What the dashboard will not tell you", intro: "Keep other records for these:", items: [
        "Your personal tax position", "Hours spent outside the call", "Whether money has reached your own bank account",
        "Income from work arranged outside BookACall",
      ] },
    ],
    faqs: [
      ["Can a colleague see my earnings?", "Access follows roles. A company administrator can view company-wide payment reports; other access depends on permissions."],
      ["Is there a mobile app for it?", "No separate app is described. The web interface is designed to be responsive on phones."],
      ["Will the figures include bookings made before I joined a company?", "Your personal profile and any company profiles can be kept separate. [Placeholder: how earnings are grouped across affiliations]."],
      ["Are different currencies added together?", "Without conversion enabled they should be read separately. [Placeholder: layout of multi-currency totals on the dashboard]."],
    ],
    related: [P + "consultant-earnings", P + "payment-reports", P + "financial-analytics"],
  },
  "/payments/payment-reports": {
    title: "Payment Reports", heading: "Exporting payment data you can work with",
    description: "Planned BookACall payment reports: who can run them, date filters, CSV, Excel and PDF export, and access limits.",
    lead: "Dashboards are for glancing. Reports are for filing, sharing with an accountant and answering a specific question later.",
    sections: [
      { kind: "table", heading: "Who gets which report", columns: ["Role", "Scope"], rows: [
        ["Consultant", "Own earnings and payment history"],
        ["Company admin", "Payments across their company only"],
        ["Platform super admin", "Transactions and payment volume across the platform"],
      ] },
      { kind: "prose", heading: "Make a report answer one question", paragraphs: [
        "Decide what you need to know before choosing a range. A tax preparation file, a list of refunds to explain and a performance review each need different periods and columns. Name exported files with the period and company so that an older copy is not mistaken for the current one. [Placeholder: exact report columns].",
      ] },
      { kind: "cards", heading: "Pick a format for the job", items: [
        ["CSV", "For importing into another tool or processing with a script."],
        ["Excel", "For filtering and pivoting by hand."],
        ["PDF", "For a fixed copy to attach or archive."],
      ] },
      { kind: "steps", heading: "Building a refund review", intro: "A hypothetical task for a company administrator.", items: [
        ["Choose the period", "Select the previous month."],
        ["Look at payment status", "Find refunded and partially refunded entries."],
        ["Export to a spreadsheet", "Group the rows by consultant and currency."],
        ["Follow up", "Check whether a policy or a service description is causing repeat cancellations."],
      ] },
      { kind: "table", heading: "Matching a request to a range", columns: ["Request", "Period to choose"], rows: [
        ["What came in this morning?", "Today"],
        ["Anything odd over the weekend?", "Last 7 days"],
        ["Monthly file for the accountant", "Previous month"],
        ["A financial year or quarter", "Custom range with both end dates written down"],
      ] },
      { kind: "list", heading: "Before you send a file on", intro: "A two-minute check avoids most follow-up questions:", items: [
        "The date range and timezone basis are stated", "Currencies are not summed together",
        "Refunded amounts are visible, not silently netted off", "Only the columns the recipient needs are included",
        "The recipient is entitled to see these customers' details",
      ] },
      { kind: "cards", heading: "Three reports, three readers", items: [
        ["For an accountant", "A fixed month, every payment and return, with tax amounts and transaction IDs where the export provides them."],
        ["For a team lead", "Bookings and money by consultant, without customer contact details unless truly needed."],
        ["For a support query", "A narrow range around one booking, used to trace what happened and then discarded."],
      ] },
      { kind: "prose", heading: "When a report and a dashboard disagree", paragraphs: [
        "Compare the filters first: a different range, status or timezone basis explains many gaps. If the figures still differ, note both, take one booking that appears in only one of them and trace it. [Placeholder: how to report a suspected data error].",
      ] },
      { kind: "prose", heading: "Handling exported files", paragraphs: [
        "Once downloaded, a report leaves the platform's access controls behind. It may contain customer details, so store it where only the right people can open it and delete copies you no longer need.",
        "A file is also a snapshot. A refund processed tomorrow will not appear in today's export, so run it again rather than editing figures by hand.",
      ] },
    ],
    faqs: [
      ["Can a company admin export another company's payments?", "No. Reports must respect role and company permissions, enforced on the server."],
      ["Can reports be emailed on a schedule?", "Scheduled delivery is not described in the design. [Placeholder: decision on scheduled reports]."],
      ["What date ranges are planned?", "Today, yesterday, the last 7 or 30 days, this month, the previous month and a custom range."],
      ["Do reports include full card numbers?", "They cannot, because card numbers are not stored. Transaction identifiers are what link a row to the provider."],
    ],
    related: [P + "payment-reconciliation", P + "financial-analytics", "/business/team-payment-reports"],
  },
  "/payments/invoice-generation": {
    title: "Invoice Generation", heading: "Invoices created from the booking record",
    description: "How BookACall plans to generate invoices for paid consultations, and which details sellers still need to decide.",
    lead: "An invoice should not be retyped from a chat thread. The aim is to build it from the data already attached to the booking.",
    sections: [
      { kind: "prose", heading: "Who is the seller?", paragraphs: [
        "Settle this before anything else. If a company collects the money, its legal details probably belong on the invoice; under central collection or a consultant arrangement the answer may differ. BookACall cannot decide it for you.",
        "[Placeholder: invoice template, numbering scheme and mandatory legal fields per country].",
      ] },
      { kind: "list", heading: "Data available to an invoice", intro: "The booking and payment records hold:", items: [
        "Booking reference and customer details", "Consultant and company", "Service, duration and date",
        "Original price, currency and any discount or booking fee", "Tax amount and transaction reference",
      ] },
      { kind: "table", heading: "Questions to put to your accountant", columns: ["Topic", "Ask"], rows: [
        ["Timing", "Should the document be dated at payment or at the session?"],
        ["Numbering", "Is an unbroken sequence required, and per which entity?"],
        ["Tax lines", "Which rates and registrations must be shown, if any?"],
        ["Currency", "Is a home-currency equivalent needed on foreign sales?"],
        ["Retention", "How long must copies be kept?"],
      ] },
      { kind: "cards", heading: "Edge cases to plan", items: [
        ["Price changed later", "The invoice should reflect the price captured with the booking, not today's list."],
        ["Refund after issue", "Your accountant may require a credit note or another correction."],
        ["Business customers", "They may ask for their company name or tax number, which you would need to collect."],
        ["Rescheduled session", "Decide whether a new date requires any change to the document already issued."],
      ] },
      { kind: "prose", heading: "A hypothetical corporate client", paragraphs: [
        "A manager books a one hour session with a personal email, then asks for an invoice in her employer's name. The booking holds what she typed at checkout, so the employer's details may be missing. Decide in advance whether you add a question about billing details to your booking form, and who may correct an issued document.",
      ] },
      { kind: "prose", heading: "Check a sample before the first customer", paragraphs: [
        "Once invoice generation exists, produce a test invoice for each currency and each selling entity you use, and hand it to your accountant. Problems such as a missing registration detail or an unclear tax line are far cheaper to fix before documents have been sent to customers.",
      ] },
      { kind: "prose", heading: "Correcting a mistake", paragraphs: [
        "If a client spots a wrong name or detail, avoid editing a downloaded file by hand. Ask your accountant whether the document should be cancelled and reissued or adjusted by a separate note, and keep both versions with the booking reference. How corrections will work inside the product is not yet specified.",
      ] },
      { kind: "steps", heading: "Getting your details ready", items: [
        ["Confirm the legal name", "Use the registered form for the selling entity."],
        ["Gather addresses and registrations", "Include only what actually applies to you."],
        ["Write service names clearly", "They are likely to appear on documents your client files."],
        ["Assign an owner", "One person should answer invoice queries and corrections."],
      ] },
    ],
    faqs: [
      ["Will invoices be legally compliant in my country?", "No such claim is made. Check the format and fields with a qualified adviser."],
      ["Is an invoice the same as a receipt?", "Generally an invoice states what is charged and a receipt acknowledges payment. Your local rules may define them precisely."],
      ["Can a company use its logo on invoices?", "Company branding is planned, but its use on invoices is not specified. [Placeholder: invoice branding options]."],
      ["Is an invoice produced for a failed payment?", "No money was received in that case. [Placeholder: whether any pre-payment document is offered]."],
    ],
    related: [P + "downloadable-receipts", P + "partial-refunds", P + "company-revenue-management"],
  },
  "/payments/downloadable-receipts": {
    title: "Downloadable Receipts", heading: "Getting proof of what you paid",
    description: "For customers: how BookACall is designed to let you download a receipt for a paid consultation, with no account needed.",
    lead: "You may need a receipt for an expense claim or your own files. The design aims to make that possible without writing to the consultant.",
    sections: [
      { kind: "steps", heading: "Finding your receipt", items: [
        ["Open your booking email", "It leads to your booking through a secure link."],
        ["View the booking", "Check that its status shows the payment went through."],
        ["Download", "Save the receipt, or the invoice where one is provided."],
        ["File it", "Keep the booking reference with it for any later query."],
      ] },
      { kind: "table", heading: "What to check on it", columns: ["Item", "Check that"], rows: [
        ["Name and email", "They match the person claiming the expense"],
        ["Amount and currency", "They match your card or bank entry, allowing for bank conversion"],
        ["Service and date", "They describe the session you booked"],
        ["Seller", "It names who your employer expects"],
      ] },
      { kind: "prose", heading: "If your employer wants more than a receipt", paragraphs: [
        "Some expense policies ask for a tax invoice, a company name or proof of attendance. A payment receipt may not satisfy all of these. Check the policy before booking, and put any needed business details in the booking description or ask the consultant, since a receipt cannot prove the session took place.",
      ] },
      { kind: "cards", heading: "Which situation are you in?", items: [
        ["Payment confirmed", "A receipt should reflect the amount shown against your booking."],
        ["Still pending", "Wait for verification; there is nothing settled to acknowledge yet."],
        ["Payment failed", "Check your bank activity and contact support if money left anyway."],
        ["Refunded in part", "Keep the original document together with the notice of what came back."],
      ] },
      { kind: "prose", heading: "Ask before you pay, if it matters", paragraphs: [
        "If reimbursement depends on particular wording, a company name or a tax number, raise it with the consultant before booking. It is far easier to agree what can be provided in advance than to have a document changed afterwards. Save the file soon after the session while the booking email is still easy to find, and keep your own copy rather than relying on being able to fetch it again.",
      ] },
      { kind: "prose", heading: "Keep the link private", paragraphs: [
        "The secure link opens your booking without a password. Forwarding the whole confirmation email to a finance team could give them access to the booking, so send the downloaded file instead.",
      ] },
      { kind: "list", heading: "A hypothetical expense claim", intro: "An employee claiming back a coaching call might attach:", items: [
        "The downloaded receipt or invoice", "The card or bank statement line showing the charge",
        "The booking reference", "A short note on the business purpose, if the employer asks",
        "Evidence of any refund, so the claim matches the net cost",
      ] },
      { kind: "prose", heading: "When the figures do not match", paragraphs: [
        "Your statement may differ from the receipt if your bank converted currencies or added its own charge. The receipt shows what was charged for the consultation; the bank can explain anything it added. If the base amount itself looks wrong, quote the booking reference to support. [Placeholder: support contact].",
      ] },
    ],
    faqs: [
      ["I lost the email. Can I still get a receipt?", "[Placeholder: process for resending the secure booking link]."],
      ["Will the receipt update after a refund?", "Refunds are recorded separately. [Placeholder: format of refund acknowledgements]."],
      ["Does downloading a receipt require registration?", "No account is required to book, and booking details are reached through the secure link."],
      ["Can the consultant send me a copy instead?", "They may be able to help from their side. [Placeholder: whether consultants can resend receipts]."],
      ["Can I download it more than once?","The design provides downloadable receipts. [Placeholder: how long the booking link and files remain available]."],
    ],
    related: [P + "invoice-generation", P + "consultation-payments", "/trust-and-support/data-protection"],
  },
  "/payments/consultation-booking-fees": {
    title: "Consultation Booking Fees", heading: "Adding a booking fee on top of your price",
    description: "Booking fees on BookACall: how they differ from commissions and gateway fees, and how to explain them to customers.",
    lead: "A booking fee is a distinct charge attached to making a booking. Used carelessly it surprises people at checkout.",
    sections: [
      { kind: "table", heading: "Three charges that get confused", columns: ["Charge", "What it is"], rows: [
        ["Booking fee", "An added charge on a booking, configured as part of pricing or the platform model"],
        ["Platform commission", "A share of each booking retained by the platform"],
        ["Gateway fee", "What the payment provider charges to process money"],
      ] },
      { kind: "cards", heading: "Decide before enabling one", items: [
        ["Who sets it", "A consultant's pricing setting and a platform-level fixed fee are different things."],
        ["Who bears it", "Add it to the customer's total, or absorb it in your price."],
        ["Is it refundable", "State this in the cancellation policy."],
        ["Is it taxable", "Ask your adviser; the platform does not determine this."],
      ] },
      { kind: "prose", heading: "Showing the total", paragraphs: [
        "A hypothetical customer choosing a ₹5,000 session should learn about any added fee at the review step, before paying, not from their bank statement. Whether your jurisdiction requires a particular way of displaying charges is something to confirm.",
        "No fee amounts are published. [Placeholder: platform fixed booking fee, if one applies].",
      ] },
      { kind: "prose", heading: "Fee or higher price?", paragraphs: [
        "Folding the cost into your price gives the customer one number to weigh. A separate fee shows what is being charged for but can feel like an extra at the last step. If you cannot describe in one line what the fee covers, a single price is probably the clearer choice.",
      ] },
      { kind: "table", heading: "A hypothetical cancellation with a fee", intro: "Invented figures: a ₹5,000 session plus a ₹100 fee.", columns: ["Your stated term", "Returned on an eligible cancellation"], rows: [
        ["Fee is refundable", "₹5,100"],
        ["Fee is kept", "₹5,000"],
        ["Nothing said", "Expect a dispute about the missing ₹100"],
      ] },
      { kind: "steps", heading: "Introducing a fee", items: [
        ["Write one line of purpose", "Say what the customer gets for it."],
        ["Update the refund wording", "Address the fee by name."],
        ["Preview the review step", "Check price, fee and total can be told apart on a small screen."],
        ["Watch what happens", "Compare completed bookings before and after, without assuming the fee caused any change."],
      ] },
      { kind: "prose", heading: "Wording customers can follow", paragraphs: [
        "Compare two labels. “Processing” leaves a customer guessing who charges it and why. “Booking fee, kept if you cancel after the cut-off” answers both questions in one line. Use the same words on your service page, at the review step and in your refund terms, so nobody has to work out whether three names mean one charge. Where the fee belongs to the platform rather than to you, say that too, because the customer will ask you first.",
      ] },
      { kind: "list", heading: "Things a fee should not be used for", intro: "Avoid these, which invite complaints or legal questions:", items: [
        "Hiding the true cost of the session until late", "Recovering a provider charge where rules forbid surcharging",
        "Presenting your own charge as a tax", "Applying it to some customers without a stated reason",
      ] },
    ],
    faqs: [
      ["Is there a booking fee for every consultation?", "That is not decided. A fixed booking fee is one of several business models the platform is designed to support."],
      ["Does changing the fee affect existing bookings?", "No. Each booking retains the pricing information it was made with."],
      ["Can a discount apply to the booking fee too?", "That is not defined. [Placeholder: interaction between discounts and booking fees]."],
      ["Is a booking fee the same as a deposit?", "No. The design takes full payment before confirmation and does not describe part-payment deposits."],
    ],
    related: [P + "platform-commission-management", P + "consultation-pricing", "/pricing"],
  },
  "/payments/platform-commission-management": {
    title: "Platform Commission Management", heading: "Configuring commissions without hardcoding them",
    description: "How BookACall platform administrators are designed to configure per-booking commissions, and what the ledger should record.",
    lead: "This page concerns the platform operator's share of bookings: who configures it and how it should leave a trail.",
    sections: [
      { kind: "prose", heading: "Configuration, not code", paragraphs: [
        "Commission percentages and subscription prices are not to be written into the software. The platform super admin configures them, so commercial terms can change without a new build. No rate has been published. [Placeholder: commission terms].",
        "Commission configuration belongs to the commercial launch phase of the plan, so treat the screens and options as design intent.",
      ] },
      { kind: "list", heading: "Policy questions to answer first", intro: "A percentage alone is not a policy:", items: [
        "Is commission calculated before or after tax?", "Does it include or exclude the booking fee?",
        "Is it returned when the customer is refunded?", "How is it split on a partial refund?",
        "Does it vary by plan or by company?", "From what date does a new rate apply?",
      ] },
      { kind: "table", heading: "Settlement model changes how it is collected", columns: ["Where customer money lands", "Consequence for commission"], rows: [
        ["Company merchant account", "The operator's share has to be billed to or collected from the company"],
        ["Central collection", "The share can be retained before amounts are passed on"],
        ["Connected account arrangement", "Any split depends on provider approval and capability"],
      ] },
      { kind: "steps", heading: "Introducing a rate change responsibly", items: [
        ["Write the new terms", "Say which companies or plans are affected and from when."],
        ["Tell affected sellers", "Give them time to review their own prices."],
        ["Configure and record", "Have a super admin apply it, with the action logged."],
        ["Spot check", "Confirm new bookings follow the new terms and older ones are unchanged."],
      ] },
      { kind: "cards", heading: "Trail and accountability", items: [
        ["Ledger entries", "The ledger architecture is meant to accommodate commissions, platform fees, refunds and later payouts."],
        ["Audit log", "Important administrative actions, which should include changing commercial settings, are logged."],
        ["Stable history", "A rate change should not rewrite what applied to earlier bookings."],
        ["Restricted access", "Role-based access control keeps these settings away from company and consultant users."],
      ] },
      { kind: "prose", heading: "A hypothetical refund question", paragraphs: [
        "Say a booking carried a commission and the customer later receives half back. One policy reduces the platform share in proportion; another keeps it whole. Neither is built into the requirements, so the operator must choose, publish the choice and make sure the ledger shows which was applied.",
      ] },
      { kind: "prose", heading: "Telling sellers what to expect", paragraphs: [
        "Companies price their services around what they keep. Publish the basis of the calculation, a worked example using made-up amounts, the treatment of returns and the way a seller can query a figure. A term that cannot be explained with one sample booking is likely to produce support requests later.",
      ] },
      { kind: "list", heading: "Tests worth running before charging anyone", intro: "Use sample bookings to confirm:", items: [
        "Totals add up in each currency without rounding drift", "A cancelled and refunded booking leaves the expected balance",
        "A booking made before a change keeps the old terms", "Company reports do not expose another company's commission",
      ] },
    ],
    faqs: [
      ["Can a company administrator change the commission?", "Commission configuration is listed as a platform super admin permission."],
      ["Is commission the only way the platform can charge?", "No. Subscriptions, fixed booking fees, enterprise plans and other models are also anticipated."],
      ["Where would a consultant see commission deducted?", "Net amounts are part of the payment record. [Placeholder: how commission is itemised to consultants]."],
      ["Is commission the same as the gateway fee?", "No. One is the operator's share; the other is charged by the payment provider, and records should keep them apart."],
      ["Can commission be set to nothing?","Subscription or fee models could stand without it. [Placeholder: permitted range of commission settings]."],
    ],
    related: [P + "saas-monetization", P + "revenue-settlement", "/pricing/platform-commission-plans"],
  },
  "/payments/revenue-settlement": {
    title: "Revenue Settlement", heading: "Whose account does the money reach?",
    description: "The three settlement models BookACall is designed to support, and why automatic consultant payouts are not assumed.",
    lead: "Before a first paid booking, someone must decide where customer money goes. That choice shapes invoices, refunds and reporting.",
    sections: [
      { kind: "table", heading: "Three models", columns: ["Model", "Money goes to", "Follow-on work"], rows: [
        ["Company merchant account", "The consultant's company", "Company handles any internal share"],
        ["Central collection", "The platform operator", "Amounts owed onward must be tracked and paid"],
        ["Connected account or marketplace", "The consultant", "Needs provider approval and onboarding"],
      ] },
      { kind: "prose", heading: "What the first release assumes", paragraphs: [
        "The MVP plan is a configured merchant account per company or an approved central collection model. Automatic payouts to individual consultants should not be expected without payment provider approval and regulatory onboarding.",
      ] },
      { kind: "steps", heading: "Choosing a model", items: [
        ["Map the sellers", "Employees, founders and independent consultants may need different treatment."],
        ["Check eligibility", "Merchant country, settlement currencies and cross-border rules."],
        ["Assign refund responsibility", "Whoever holds the money must be able to return it."],
        ["Take advice", "Legal and tax consequences differ between models."],
      ] },
      { kind: "prose", heading: "A hypothetical booking under two models", paragraphs: [
        "A customer pays for a strategy session with an employed consultant. With a company account, the money reaches the company directly and whether the employee sees any of it is a matter of company policy. With central collection, the operator first holds it, records what is owed to the company after any deductions and transfers it later. The customer sees the same booking either way, but the paperwork behind it differs.",
      ] },
      { kind: "cards", heading: "What each side needs to know", items: [
        ["Customer", "Who is selling and who to contact about money."],
        ["Consultant", "Whether anything is owed to them, by whom and in what currency."],
        ["Company", "Which deposits correspond to which bookings."],
        ["Operator", "What it holds on behalf of others, if it collects centrally."],
      ] },
      { kind: "prose", heading: "What changing models later involves", paragraphs: [
        "Moving from central collection to company accounts, for example, affects more than a setting. Existing bookings were paid into the old arrangement, and their refunds have to be handled there. Plan a cut-over date, keep access to both sets of records and tell consultants which bookings fall on each side so that nobody is left guessing who owes what.",
      ] },
      { kind: "table", heading: "Effects beyond the bank account", columns: ["Area", "What the model influences"], rows: [
        ["Invoices", "Whose legal details the customer is likely to expect"],
        ["Refunds", "Which account sends money back and who approves it"],
        ["Reconciliation", "Whether you match provider entries or onward transfers"],
        ["Disputes", "Who the provider contacts when a customer challenges a charge"],
      ] },
      { kind: "prose", heading: "Signals that a model does not fit", paragraphs: [
        "Reconsider if consultants regularly ask where their money is, if refunds have to be chased from someone who no longer holds the funds, or if finance cannot say which entity made a sale. These point to a mismatch between who sells and who collects.",
      ] },
      { kind: "list", heading: "Put in writing before launch", intro: "An agreement between the parties should cover:", items: [
        "How often amounts owed are calculated", "Which deductions come off first",
        "How refunds issued after a transfer are recovered", "Who absorbs disputes and their costs",
        "What happens to balances if the relationship ends",
      ] },
    ],
    faqs: [
      ["How often will money be settled?", "Settlement timing depends on the provider and arrangement, so none is stated."],
      ["Can independent consultants use central collection?", "It is a possible route only where that model has been approved. [Placeholder: terms for independents]."],
      ["Does the ledger support future payouts?", "The ledger architecture is meant to be ready for payouts, alongside commissions, platform fees and refunds. Payouts are not promised."],
      ["Can different companies use different models?", "Companies can have different payment configurations. [Placeholder: which settlement models can be chosen per company]."],
    ],
    related: [P + "company-revenue-management", P + "platform-commission-management", P + "payment-gateway-integration"],
  },
  "/payments/company-revenue-management": {
    title: "Company Revenue Management", heading: "Overseeing consultation money across a team",
    description: "How company admins are designed to configure payments and review revenue across consultants on BookACall.",
    lead: "When several people in one company sell their time, somebody has to answer for the total.",
    sections: [
      { kind: "cards", heading: "A company admin's levers", items: [
        ["Payment settings", "Configure how the company collects."],
        ["Default currency", "Part of the company record, alongside country and timezone."],
        ["Consultation settings", "Rules and permissions for who may offer consultations."],
        ["Company reports", "Revenue, payment status and consultant performance."],
      ] },
      { kind: "steps", heading: "Setting up before the first sale", items: [
        ["Record the company", "Enter country, default currency and timezone."],
        ["Configure collection", "Connect or agree the payment arrangement the company will use."],
        ["Invite consultants", "Assign roles, departments and consultation permissions."],
        ["Agree prices and policies", "Decide what is common to the team and what each person sets."],
        ["Name finance contacts", "Choose who reads reports and who handles refund requests."],
      ] },
      { kind: "list", heading: "Internal rules to write down", intro: "Software settings do not replace these decisions:", items: [
        "Whether employees keep any share of consultation fees", "Who approves price changes", "Who may issue refunds and up to what amount",
        "What happens to future bookings when someone leaves",
      ] },
      { kind: "table", heading: "Where each figure helps", columns: ["Dashboard figure", "Management question"], rows: [
        ["Company revenue", "How much came through this period?"],
        ["Cancellation rate", "Is a policy or schedule causing lost sessions?"],
        ["Popular services", "What should more of the team offer?"],
        ["Payment status", "Is anything awaiting money or awaiting return?"],
      ] },
      { kind: "prose", heading: "One person, two companies", paragraphs: [
        "A consultant can belong to more than one company without a second account. Each company controls visibility and permissions for its own side, and its administrator should see only its own bookings and payments. Agree with the consultant which bookings are made under which affiliation, so money lands where both expect.",
      ] },
      { kind: "prose", heading: "A hypothetical offboarding", paragraphs: [
        "Suppose a team member leaves with several paid sessions still ahead. Someone must decide whether a colleague takes each call, whether it is refunded, and who contacts the customer. Soft deletion and deactivation can preserve records, but the choice about money and promises remains with the company.",
      ] },
      { kind: "cards", heading: "Mixed teams need separate answers", items: [
        ["Salaried staff", "Say whether consultations count as normal work and when they may be offered."],
        ["Founders and directors", "Clarify whether their sessions are sold by the company or in their own name."],
        ["Associated independents", "Agree commercial terms before their bookings flow into the company account."],
      ] },
      { kind: "prose", heading: "Watching permissions as the team grows", paragraphs: [
        "Review who holds the company admin role whenever someone joins or moves. Payment settings and company-wide reports are sensitive, so give them to the few people who need them, and use consultation permissions to control who may sell time at all. Important actions are meant to be audit logged, which helps when a setting changes unexpectedly.",
      ] },
      { kind: "list", heading: "A monthly review agenda", intro: "Thirty minutes with these items covers most surprises:", items: [
        "Revenue by currency against the previous month", "Refunds and the reasons recorded for them",
        "Consultants with no bookings or many cancellations", "Payments held for review",
        "Price or permission changes made since the last meeting",
      ] },
    ],
    faqs: [
      ["Can we split fees with employees inside BookACall?", "Automatic splitting or payroll is not described. Plan to handle shares through your own processes."],
      ["Can one admin view all our group companies at once?", "Company data is isolated per company. Centralised billing is an enterprise roadmap item."],
      ["Can members in different departments have different permissions?", "Admins can assign departments and consultation permissions. Department-level permissions as an enterprise feature are on the roadmap."],
      ["Is there a limit on consultants per company?", "Unlimited consultants are envisaged, subject to subscription limits. [Placeholder: plan limits]."],
    ],
    related: ["/business/company-revenue-analytics", "/business/company-payment-configuration", P + "revenue-settlement"],
  },
  "/payments/consultant-earnings": {
    title: "Consultant Earnings", heading: "What you are owed for your time",
    description: "How a BookACall consultant's earnings relate to price, deductions, settlement model, company rules and refunds.",
    lead: "Setting a price answers what the customer pays. Your earnings depend on what happens to that payment afterwards.",
    sections: [
      { kind: "cards", heading: "It depends how you work", items: [
        ["Independent", "Your arrangement with whoever collects the money determines what reaches you, after any deductions."],
        ["Company employee", "The company may be the recipient, with your share, if any, set by its own policy."],
        ["Founder or director", "The money may belong to the business rather than to you personally."],
      ] },
      { kind: "steps", heading: "Tracing one booking", intro: "A hypothetical walk-through without figures.", items: [
        ["Customer pays", "The full amount is recorded with its currency."],
        ["Deductions are noted", "Gateway fee, tax and any commission as applicable."],
        ["Session takes place", "The booking moves to completed, or to no show."],
        ["Settlement happens", "Money moves according to the model in use, outside or inside the provider."],
        ["Later adjustments", "A refund after the call reduces what was previously counted."],
      ] },
      { kind: "list", heading: "Ask before you publish a price", intro: "Get written answers to:", items: [
        "Who is the merchant of record for my bookings?", "What is deducted, and when do I see it?",
        "How am I paid and in which currency?", "Who bears the cost of a refund?",
      ] },
      { kind: "table", heading: "Events that change what you are owed", columns: ["Event", "Point to check in your agreement"], rows: [
        ["You cancel the session", "Whether any fee already incurred is charged back to you"],
        ["Customer misses the call", "Whether the money is kept and shared as usual"],
        ["A dispute is raised", "Who responds and whether funds are held meanwhile"],
        ["You leave the company", "How sessions already paid but not delivered are treated"],
      ] },
      { kind: "prose", heading: "Allow for the time around the call", paragraphs: [
        "A paid hour often includes reading the customer's questions beforehand and sending notes afterwards. Compare what reaches you with the full time spent, not only the slot length. Buffers and daily limits help keep that time visible in your calendar.",
      ] },
      { kind: "prose", heading: "Two consultants, same price", paragraphs: [
        "Suppose two people each sell an hour at the same amount. One is independent and bears charges and returns herself. The other is employed, the company receives the fee and her pay is unchanged. The customer sees identical pages, yet what each can call earnings is entirely different, which is why the arrangement matters more than the listed figure.",
      ] },
      { kind: "prose", heading: "Keeping your own record", paragraphs: [
        "Export or note your payment history each month and compare it with what you actually received. If a company or the operator passes money on to you, ask for the booking references behind each transfer so a missing session can be spotted early rather than at year end.",
      ] },
      { kind: "cards", heading: "Professional duties travel with the fee", items: [
        ["Your licence", "Regulated advice may require permissions that a booking tool cannot grant."],
        ["Your employer", "Check any rule about paid work outside or alongside your job."],
        ["Your records", "Keep what your tax adviser asks for, including refunds."],
      ] },
    ],
    faqs: [
      ["Will BookACall pay me automatically?", "Do not assume it. Individual payouts require provider approval and regulatory onboarding."],
      ["Who handles my income tax?", "You, or your employer where applicable. BookACall gives no tax advice."],
      ["Where can I see what I have earned?", "The planned consultant dashboard includes total revenue, pending payments and payment reports."],
      ["Are unpaid bookings part of my earnings?", "No. Until payment is verified there is nothing earned, and an unfinished checkout may simply expire."],
      ["Does BookACall promise a level of earnings?","No. Demand, your service and your availability are outside anything the platform can guarantee."],
    ],
    related: [P + "earnings-dashboard", P + "consultation-revenue", P + "revenue-settlement"],
  },
  "/payments/payment-security": {
    title: "Payment Security", heading: "Protecting the checkout and what follows it",
    description: "Payment safeguards in the BookACall design: hosted checkout, no stored card data, signed webhooks and tenant isolation.",
    lead: "These are the controls specified for money moving through the booking flow. They are design requirements, not a certification.",
    sections: [
      { kind: "table", heading: "Threats and planned controls", columns: ["Risk", "Control"], rows: [
        ["Card data being stolen from the platform", "Card numbers and CVV are never stored"],
        ["A forged “payment succeeded” message", "Signature check on the raw body, compared in constant time"],
        ["A genuine message replayed", "Idempotent processing of each event"],
        ["A paid amount that differs from the price", "No confirmation; sent to review"],
        ["One company reading another's payments", "Server-side tenant isolation"],
      ] },
      { kind: "cards", heading: "Around the payment itself", items: [
        ["Transport", "HTTPS for connections."],
        ["Admin accounts", "Multi-factor authentication for administrators, with brute-force protection."],
        ["Logs", "Audit logging of important actions and masking of sensitive information."],
        ["Secrets", "Payment credentials kept out of source code."],
      ] },
      { kind: "prose", heading: "Testing the controls", paragraphs: [
        "Controls are only useful if they are exercised. The testing plan includes payment security tests, tenant isolation tests, a failed payment followed by a visit to the success address, and duplicate webhook delivery. A production security audit is listed for the commercial launch phase.",
      ] },
      { kind: "steps", heading: "How one attack attempt should end", intro: "A hypothetical: someone tries to get a session without paying.", items: [
        ["Holds a slot", "They start a booking and stop at checkout."],
        ["Visits the success address", "The page changes nothing on the server."],
        ["Sends a fake notification", "Without a valid signature it is rejected."],
        ["Waits", "The hold times out and the time returns to other customers."],
      ] },
      { kind: "list", heading: "Responsibilities for companies and consultants", intro: "Platform controls cannot cover these for you:", items: [
        "Use a unique password and protect the email account that can reset it", "Remove access promptly when someone leaves",
        "Limit who may issue refunds or change payment settings", "Store exported payment files somewhere access is restricted",
        "Treat unexpected requests to change bank details with suspicion",
      ] },
      { kind: "prose", heading: "If you suspect something is wrong", paragraphs: [
        "An unexpected refund, a changed payment setting or a message asking you to pay somewhere new all deserve attention. Stop, avoid clicking links in the message, and check the booking through your usual route. Administrators should review recent audit entries, reset affected credentials and contact the payment provider. Keep a note of times and references, since they help anyone investigating. [Placeholder: incident reporting process].",
      ] },
      { kind: "prose", heading: "What you should still watch", paragraphs: [
        "No design removes every risk. Check the web address before entering payment details, never send card numbers by chat or email, and be wary of anyone asking you to pay outside the booking flow for a session listed on it.",
        "No compliance certification is claimed. [Placeholder: security audit results and reporting contact].",
      ] },
      { kind: "cards", heading: "Questions for a security reviewer", items: [
        ["Provider", "Which gateway is used, and what does its checkout handle itself?"],
        ["Keys", "Who can read or rotate webhook secrets?"],
        ["Recovery", "How are backups taken and restoration rehearsed?"],
      ] },
    ],
    faqs: [
      ["Can a consultant see my card number?", "No. Card details are meant to stay with the payment provider's checkout or tokenisation."],
      ["Has the system been audited?", "Not stated. A security audit is among the planned deliverables."],
      ["Are meeting links protected too?", "Yes, protecting meeting links is a stated requirement, and a Zoom host start link must never be shown to customers."],
      ["Do I need to trust the consultant with payment details?", "No. You enter them at the provider's checkout, and nobody offering a consultation needs your card number or PIN."],
      ["What should I do about a charge I do not recognise?","Contact your bank or card issuer promptly and keep any booking email. [Placeholder: platform fraud reporting contact]."],
    ],
    related: ["/trust-and-support/payment-security", P + "payment-processing", "/trust-and-support/multi-tenant-security"],
  },
  "/payments/financial-analytics": {
    title: "Financial Analytics", heading: "Finding patterns in consultation money",
    description: "Planned BookACall financial analytics: currency, company and consultant breakdowns, monthly trends and sensible reading.",
    lead: "Reports list transactions. Analytics asks what is changing and why.",
    sections: [
      { kind: "cards", heading: "Platform-level views in the design", items: [
        ["Payment volume and platform revenue", "Two different measures: money processed, and the operator's own income."],
        ["Currency-wise revenue", "INR, AED and USD read separately."],
        ["Company-wise revenue", "Which organisations account for activity."],
        ["Refund amount", "Money returned over the period."],
        ["Monthly booking trends", "Movement over time."],
      ] },
      { kind: "table", heading: "Questions and where to look", columns: ["Question", "Compare"], rows: [
        ["Did a price change hurt bookings?", "Bookings per service before and after, over similar periods"],
        ["Are refunds growing?", "Refund amount against payment volume in the same currency"],
        ["Is one consultant carrying the total?", "Bookings and revenue by consultant"],
      ] },
      { kind: "prose", heading: "Reading trends without fooling yourself", paragraphs: [
        "A rise in revenue can come from more bookings, higher prices or a shift to longer sessions. Look at the count and the mix alongside the total. A month with holidays or blocked dates offers fewer slots, which is not the same as less demand.",
      ] },
      { kind: "steps", heading: "Investigating a drop", intro: "A hypothetical: dirham revenue falls from one month to the next.", items: [
        ["Check the supply", "Were fewer hours open, or were consultants on leave?"],
        ["Check the count", "Did bookings fall, or only the average amount?"],
        ["Check returns", "Did a few large refunds land in the later month?"],
        ["Check checkout", "Were there more failed or expired bookings than before?"],
        ["State your conclusion cautiously", "Record what the figures show and what is still a guess."],
      ] },
      { kind: "prose", heading: "Turn a finding into one change", paragraphs: [
        "If a trend suggests a problem, change one thing and watch the following period: a cancellation cut-off, a set of available hours or a single price. Changing everything at once makes it impossible to tell what helped. Small numbers of bookings swing widely, so be slow to draw conclusions from them.",
      ] },
      { kind: "cards", heading: "Who asks what", items: [
        ["Platform operator", "Whether money processed and the operator's own income are moving together."],
        ["Company administrator", "Which services and people account for the company's bookings."],
        ["Consultant", "Which of their own offers and lengths customers choose."],
      ] },
      { kind: "table", heading: "Traps when comparing periods", columns: ["Trap", "Fairer approach"], rows: [
        ["A part month against a full one", "Compare the same number of days"],
        ["Ignoring public holidays", "Note how many working days each period had"],
        ["Mixing currencies after a price change", "Compare each currency with its own history"],
        ["Counting unpaid bookings as sales", "Include only verified payments in money figures"],
        ["Treating one large session as a trend", "Check whether the change survives without it"],
      ] },
      { kind: "prose", heading: "Date ranges to start with", paragraphs: [
        "The planned filters include today, yesterday, the last 7 and 30 days, this month, the previous month and a custom range. For trend questions, begin with whole months. Use short ranges to spot a sudden break, such as failures after a settings change, rather than to judge growth.",
      ] },
      { kind: "list", heading: "Boundaries", intro: "Keep these in mind:", items: [
        "Views follow role and company permissions", "Advanced analytics is an enterprise roadmap item",
        "No forecasting of future earnings is described", "Figures describe activity on the platform only, not your whole business",
      ] },
    ],
    faqs: [
      ["Can currencies be combined into one total?", "Not by default, since automatic conversion is not applied without being enabled."],
      ["Are there industry benchmarks to compare with?", "No benchmark data is offered. Compare your own periods."],
      ["Can analytics be exported?", "Reports and analytics are planned with CSV, Excel and PDF export options, within your access rights."],
      ["How fresh will the figures be?", "No refresh interval is specified. [Placeholder: how often analytics are updated]."],
    ],
    related: [P + "payment-reports", P + "company-revenue-management", P + "earnings-dashboard"],
  },
  "/payments/saas-monetization": {
    title: "SaaS Monetization", heading: "How the platform itself may make money",
    description: "The business models BookACall is designed to support, from subscriptions and commissions to booking fees and API plans.",
    lead: "Consultants earn from consultations. This page is about the other layer: how the platform operator could charge for the service.",
    sections: [
      { kind: "table", heading: "Models the design allows for", columns: ["Model", "Charged on"], rows: [
        ["Platform subscription", "A recurring plan"],
        ["Per-booking commission", "A share of each booking"],
        ["Fixed booking fee", "A set charge per booking"],
        ["Enterprise subscription", "An organisation-level agreement"],
        ["Premium profile features", "Extra profile capability"],
        ["Custom domain charges", "Using your own domain"],
        ["API usage plans", "Programmatic use"],
      ] },
      { kind: "cards", heading: "Potential tiers", intro: "Names under consideration; contents and prices are not set.", items: [
        ["Free", "Limited consultants and bookings."],
        ["Professional", "Individual consultants and advanced features."],
        ["Business", "Company and team management."],
        ["Enterprise", "Custom integrations and advanced controls."],
      ] },
      { kind: "prose", heading: "Configurable by the operator", paragraphs: [
        "Platform administrators are meant to configure pricing plans independently, and neither subscription prices nor commission percentages are to be fixed in code. Subscription billing and commission configuration sit in the commercial launch phase. Custom domains are roadmap. [Placeholder: published plans and prices].",
        "Platform subscriptions are separate from selling recurring mentorship to your own clients, which is a future consultation feature.",
      ] },
      { kind: "table", heading: "How each approach tends to feel to a seller", intro: "General reasoning, not announced terms.", columns: ["Approach", "Cost behaviour", "Suits"], rows: [
        ["Subscription only", "Same each period whatever you sell", "Steady booking volume"],
        ["Commission only", "Rises and falls with sales", "Irregular or early-stage activity"],
        ["A mix of both", "A base cost plus a variable part", "Needs careful reading of both terms"],
      ] },
      { kind: "prose", heading: "A hypothetical choice", paragraphs: [
        "Two companies compare a future offer. One has a few consultants with occasional bookings and cares most about not paying in quiet months. The other has a busy team and would rather know its cost in advance. Neither can decide until real terms exist, but each can already estimate its monthly booking count and average amount, which is what the comparison will need.",
      ] },
      { kind: "cards", heading: "Add-on style charges", items: [
        ["Profile extras", "Would matter to consultants who want more from their public page."],
        ["Own domain", "Relevant to organisations that want booking pages under their own web address, once available."],
        ["API usage", "Relevant to teams connecting BookACall to their own software, where volume of calls could shape cost."],
      ] },
      { kind: "list", heading: "Questions a prospective company should ask", intro: "Raise these once terms are published:", items: [
        "What limits apply to consultants and bookings on each tier?", "Is commission charged on top of a subscription?",
        "What happens to existing bookings if a plan changes?", "Are provider charges separate from platform charges?",
        "How is a commission treated when a customer is refunded?",
      ] },
      { kind: "prose", heading: "What stays outside the platform charge", paragraphs: [
        "Whatever model is chosen, a company may still face payment provider charges, tax on its own sales and the cost of any outside calendar or video accounts it already uses. When comparing offers, list these separately so a low headline figure is not mistaken for the whole cost.",
      ] },
      { kind: "prose", heading: "Why the tier name is not the price", paragraphs: [
        "Limits often affect real cost more than a label does. Unlimited consultants are envisaged only subject to subscription limits, and a free tier is described as restricted in both consultants and bookings, so check those boundaries against how your team actually works.",
      ] },
    ],
    faqs: [
      ["Which model will BookACall launch with?", "It has not been announced. Several may be combined."],
      ["Can I subscribe today?", "No. Nothing is on sale while the product is in development."],
      ["Are the tier names final?", "No. Free, Professional, Business and Enterprise are described as potential tiers."],
      ["Will customers pay the platform subscription?", "No such charge is described. Plans are discussed for consultants and companies, while customers pay for consultations."],
    ],
    related: ["/pricing", P + "platform-commission-management", "/pricing/api-usage-plans"],
  },
};

export default pages;
