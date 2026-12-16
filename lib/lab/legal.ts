// The CominiLab Privacy Policy and Terms of Use, served at /legal/privacy/ and /legal/terms/ (owner, 9 Dec 2026: Apple
// asks for them on the website). The app's own /privacy and /terms send people here.
//
// Written from what the app does (cominilab-app-v3, the text it showed in-app until 9 Dec 2026), with the company
// details, the court city and the rights by country carried over from the older pages on comini.in
// (owner, 9 Dec 2026). Data location: Google Cloud in the United States (the app's Firestore is nam5, the API runs in
// us-central1). Countries: worldwide except mainland China and Vietnam (owner, 16 Dec 2026; it said not EU/UK before).
// Get a legal review: EU/UK rules for children's data are not covered here yet.

export const LEGAL_UPDATED = "16 December 2026";
export const LEGAL_CONTACT = "sai@comini.in";
export const LEGAL_COMPANY = "Comini Learning Private Limited";
export const LEGAL_ADDRESS = "Mayflower, 2nd Floor, Off New Kantwadi, Bandra West, Mumbai 400050, India";
export const GRIEVANCE_OFFICER = "Sai";

export type LegalSection = { h: string; p?: string[]; li?: string[] };
export type LegalDoc = { slug: "privacy" | "terms"; title: string; description: string; intro: string; sections: LegalSection[] };

export const PRIVACY: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  description: "What CominiLab collects about parents and children, why, who it is shared with, where it is stored and the choices you have.",
  intro: `CominiLab is a maths learning app for children aged 5 and up, made by ${LEGAL_COMPANY} ("Comini", "we", "us"). A parent or guardian sets it up and manages it. This page explains what we collect, why, who we share it with, where it is kept and the choices you have.`,
  sections: [
    { h: "Who uses CominiLab", p: [
      "A parent or guardian (18 or older) creates the account and adds each child. Children use the kids’ space; the parent area is behind a check that only a parent should pass. Children never type an email address or contact details, and there is no chat with other people.",
      "By creating an account you confirm you are the child’s parent or legal guardian and that you agree to us processing your child’s information as described here.",
    ] },
    { h: "What we collect", li: [
      "About you: your email address, name, phone number (optional) and year of birth (used for the parent check). If you sign in with Google we receive your name and email from Google. If you sign in with Apple (offered on Apple devices) we receive your email from Apple, or a private relay address if you choose to hide your email, and your name the first time you sign in. Passwords are handled by Firebase Authentication; we never see them.",
      "About each child: first name, birth month and year, and the interests you pick. We do not ask for a child’s last name.",
      "Learning activity: answers in the level check, activities started and finished, scores, stars, stickers, time spent, the child’s “How did that feel?” answer, and the level we place your child at for each topic.",
      "Ask Coco: the questions you type in the parent area.",
      "Settings: your choices for reminders, progress updates, sound and the daily play time limit; on the phone app, a notification token if you turn notifications on.",
      "Usage data and error reports, collected for every account to fix problems and improve the app. It covers how the app is used: screens opened, taps (including repeated or missed taps), sessions, activities opened, finished or left, level check and sign-up steps, and loading times; and the device: platform, operating system, app version, language and time zone, and a device ID. Each event is linked to your account and to the child using the app at the time (the child’s ID, age band and level), never to their name, and it never includes anything typed. Error reports describe what went wrong in the app. We do not store your IP address. On the web, usage data also goes to Google Analytics; the phone apps send it only to us and do not use Google Analytics.",
      "Screen recordings of the children’s screens, to find and fix problems, whether or not you have an account. A recording is rebuilt from what the app showed and where it was tapped. It can show your child’s first name and their answers. It has no sound and no camera picture, and anything typed into a box is hidden. We never record the parent area, sign-in or payment pages. Only our team can watch the recordings.",
      "Before you create an account: the first steps (choosing a path, the child’s name and age screens, the level check) send the same usage data, keyed only to a device ID. When you create an account on that device, those events are joined to your account.",
      "Payments: card and UPI details go straight to Razorpay (web) or to the App Store or Google Play. We only keep your plan, its status and dates, and the payment provider’s reference. We never see or store card numbers.",
    ] },
    { h: "What we never do", li: [
      "We do not show ads, we never use your child’s data for advertising, and we do not use an advertising ID or track you across other apps and websites.",
      "We do not sell, rent or trade personal data.",
      "We do not collect your child’s precise location, contacts, photos, videos or voice.",
    ] },
    { h: "How we use it", li: [
      "To run the app: sign-in, saving progress across devices, and the daily plan.",
      "To find the right level for your child and choose activities that fit.",
      "To show you reports, answers in Ask Coco and, if you turn them on, reminders and progress updates.",
      "To manage your subscription.",
      "To fix problems and improve the app (usage data and screen recordings).",
      "To keep the service secure and meet legal duties.",
    ] },
    { h: "Who we share it with", p: [
      "Only service providers that run parts of CominiLab for us, under contract: Google Cloud and Firebase (hosting, sign-in, database, notifications), Google Analytics (web usage data), Razorpay (web payments), Apple and Google (Sign in with Apple and Google sign-in, and purchases made in their stores). We may also share information if the law requires it, to protect someone’s safety, or with a company that takes over our business, in which case we will tell you first.",
    ] },
    { h: "Where your data is stored", p: [
      "CominiLab is run from India. Your data is stored on Google Cloud servers in the United States. By using CominiLab you agree to your information being transferred to and kept there. We use Google’s contractual and security protections for this.",
      "CominiLab is available worldwide, except in mainland China and Vietnam.",
    ] },
    { h: "How long we keep it", p: [
      "We keep your account and your children’s profiles while your account is open. Usage data and error reports are deleted after 30 days. Screen recordings are deleted after 14 days; if you delete your account sooner, its recordings are still deleted when those 14 days end. You can clear a child’s progress or delete a child’s profile at any time in Parents → Profile. When you delete your account we delete your account and your children’s data, including the usage data linked to it and to your devices. Payment records may be kept for as long as tax and accounting law requires. A subscription bought in the App Store or Google Play has to be cancelled there; deleting your account does not stop it.",
    ] },
    { h: "Your choices and rights", li: [
      "See and correct your details in Parents → Profile → Edit details, and each child’s in their profile.",
      "Delete a child’s progress or profile, or your whole account, in Parents → Profile.",
      "Turn reminders and progress updates on or off, and set a daily play time limit, in Parents → Profile.",
      `Ask us for a copy of your data, a correction or deletion, or withdraw your consent, by writing to ${LEGAL_CONTACT}. We reply within 30 days (up to 45 days for a complex request, and we will tell you if we need longer).`,
    ] },
    { h: "Children’s privacy", p: [
      "CominiLab is made for children, and a parent or guardian controls every child profile. We collect only what the app needs to work: a first name, a birth month and year, and the child’s learning activity. Children cannot post anything publicly or contact other people. A parent can review, correct or delete their child’s information, or stop us collecting more, at any time, in the app or by writing to us.",
      "In the United States, we follow the Children’s Online Privacy Protection Act (COPPA): we collect children’s information only with a parent’s consent, given when the parent creates the account and adds the child.",
    ] },
    { h: "Your rights where you live", li: [
      "India: we follow the Information Technology Act, 2000 and its rules, and the Digital Personal Data Protection Act, 2023. If you are not satisfied with our answer you can complain to the Data Protection Board of India.",
      "California (CCPA/CPRA): you have the right to know what personal information we collect, to delete it, to correct it, and to opt out of its sale. We do not sell personal information.",
      "Other US states with privacy laws (such as Virginia, Colorado, Connecticut and Utah): you have similar rights to access, correct and delete your personal information.",
      "Canada: you have the right to access and correct the personal information we hold about you, under the applicable privacy laws.",
      "Australia and New Zealand: you have rights under the Privacy Act 1988 (Australia) and the Privacy Act 2020 (New Zealand), including access and correction.",
      `To use any of these rights, write to ${LEGAL_CONTACT}.`,
    ] },
    { h: "Keeping data safe", p: [
      "Data is sent over encrypted connections and stored encrypted on Google Cloud. Access is limited to the people who need it to run the service. If a breach affects you, we will tell you and the authorities as the law requires.",
    ] },
    { h: "Changes", p: ["If we change this policy we will update the date at the top and tell you in the app before important changes take effect."] },
    { h: "Contact and grievance officer", p: [
      `${LEGAL_COMPANY}, ${LEGAL_ADDRESS}. Email: ${LEGAL_CONTACT}`,
      `Grievance officer: ${GRIEVANCE_OFFICER}, ${LEGAL_CONTACT}`,
    ] },
  ],
};

export const TERMS: LegalDoc = {
  slug: "terms",
  title: "Terms of Use",
  description: "The terms for using CominiLab: accounts, the Free and Full plans, payment and renewal, cancelling, and your responsibilities.",
  intro: `These terms are an agreement between you and ${LEGAL_COMPANY} ("Comini", "we", "us") for using CominiLab. Please read them with the Privacy Policy.`,
  sections: [
    { h: "Your account", li: [
      "You must be 18 or older and the parent or legal guardian of each child you add.",
      "Keep your sign-in details private. You are responsible for what happens in your account.",
      "Give correct details, especially your child’s birth month and year, so activities fit their age.",
    ] },
    { h: "Plans", li: [
      "The Free Plan includes 3 activities a day for each child, a limited choice of activities, 3 Ask Coco questions a day and one child profile.",
      "The Full Plan opens every activity with no daily limit, the learning map, every topic’s support and practice ideas, unlimited Ask Coco and up to 4 child profiles.",
      "The Full Plan costs ₹249 a month or ₹1,199 a year, including taxes. Prices shown at checkout apply.",
    ] },
    { h: "Payment and renewal", li: [
      "The Full Plan renews automatically at the end of each period until you downgrade to Free.",
      "On the web you can downgrade to Free in Parents → Profile → Manage subscription. The Full Plan stays until the end of the period you paid for; after that your account moves to the Free Plan and nothing more is charged.",
      "If you subscribed in the App Store or Google Play, manage or cancel it in that store; its terms apply to that purchase.",
      "Payments already made are not refunded for the rest of a period, except where the law requires it.",
    ] },
    { h: "Using CominiLab", li: [
      "CominiLab is for your family’s personal, non-commercial use.",
      "We collect usage data and screen recordings to fix and improve the app. The Privacy Policy explains what they cover and how long we keep them.",
      "Do not copy, resell or take apart the app or its content, upload harmful code, or try to get around its limits or security.",
      "The activities, characters, pictures, sounds and software belong to Comini Learning Private Limited or our licensors.",
    ] },
    { h: "Learning results", p: [
      "Levels, reports and suggestions are our best estimate from your child’s answers and activities. They are not a formal assessment or a diagnosis.",
    ] },
    { h: "Availability and changes", p: [
      "We work to keep CominiLab available and correct, but it may sometimes be unavailable or change. CominiLab is available worldwide, except in mainland China and Vietnam. We may update these terms; we will tell you in the app before important changes take effect.",
    ] },
    { h: "Ending your account", p: [
      "You can delete your account at any time in Parents → Profile. We may suspend an account that breaks these terms.",
    ] },
    { h: "Liability", p: [
      "To the extent the law allows, we are not liable for indirect losses, and our total liability is limited to what you paid us in the last 12 months.",
    ] },
    { h: "Law", p: ["These terms are governed by the laws of India. Courts in Mumbai have jurisdiction."] },
    { h: "Contact", p: [`${LEGAL_COMPANY}, ${LEGAL_ADDRESS}. Email: ${LEGAL_CONTACT}`] },
  ],
};
