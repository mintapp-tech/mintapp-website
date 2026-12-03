import type { ProjectType } from "../project-types";

export type Lang = "ar" | "en";

export interface CaseStudyContent {
  eyebrow: string;
  name: string;
  category: string;
  title: string;
  sub: string;
  meta: { k: string; v: string }[];
  challengeTitle: string;
  challengeCopy: string;
  approachTitle: string;
  approachCopy: string;
  approachPoints: { t: string; d: string }[];
  uxTitle: string;
  uxPoints: { t: string; d: string }[];
  screensTitle: string;
  screensCopy: string;
  dsTitle: string;
  dsCopy: string;
  outcomeTitle: string;
  outcomeCopy: string;
  outcomePoints: string[];
  featuresTitle?: string;
  featureGroups?: { t: string; items: string[] }[];
  relatedTitle: string;
  back: string;
}

export interface HomeContent {
  tagline: string;
  nav: {
    home: string;
    work: string;
    services: string;
    about: string;
    start: string;
    lang: string;
    menu: string;
    close: string;
    switchLang: string;
    skip: string;
  };
  // The header's Contact panel: two routes, a project or a general inquiry.
  contact: {
    nav: string;
    title: string;
    startTitle: string;
    startDesc: string;
    generalTitle: string;
    generalDesc: string;
    reply: string;
    close: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    sub: string;
    cta1: string;
    cta2: string;
    freeMeeting: string;
    fit: string;
    // Visual only (aria-hidden): an unclear idea resolving into a first-call direction.
    board: {
      idea: string;
      direction: string;
      fragments: string[];
      context: string;
      contextText: string;
      questions: string;
      next: string;
      nextText: string;
    };
  };
  testimonials: {
    eyebrow: string;
    title: string;
    // Shown under a quote displayed in its original language (no approved translation).
    quotedIn: { en: string; ar: string };
    // Shown only with labelled sample content on a review Preview.
  };
  team: {
    eyebrow: string;
    title: string;
    sub: string;
    // Accessible name of a profile link; "{name}" is replaced.
    linkedinLabel: string;
  };
  fiverrReviews: {
    title: string;
    // Says whose reviews these are and where they come from.
    source: string;
    // "4.4 ★ · 20 reviews": the profile's totals, shown beside the quotes.
    reviews: string;
    link: string;
    ratingLabel: string;
    // Accessible name of the sideways-scrolling row of reviews.
    rowLabel: string;
    readMore: string;
    readLess: string;
  };
  work: {
    eyebrow: string;
    // Badge on cards of products Mintapp owns rather than built for a client.
    inHouse: string;
    title: string;
    intro: string;
    cta: string;
    scrollHint: string;
    featured: { name: string; category: string; desc: string; tags: string[] };
    p1: { name: string; category: string; desc: string; tags: string[] };
    p2: { name: string; category: string; desc: string; tags: string[] };
    p4: { name: string; category: string; desc: string; tags: string[] };
    p6: { name: string; category: string; desc: string; tags: string[] };
    otj: { name: string; category: string; desc: string; tags: string[] };
    // Compact cards under the main grid, keyed by case-study slug.
    more: Record<"whhr" | "budgetly" | "pmps" | "circuitscraft", { name: string; category: string; desc: string }>;
  };
  svc: {
    eyebrow: string;
    title: string;
    more: string;
    needLabel: string;
    items: { title: string; need: string; desc: string; points: string[] }[];
    stripLabel: string;
    strip: string[];
  };
  proc: {
    eyebrow: string;
    title: string;
    steps: { n: string; title: string; desc: string; points?: string[] }[];
    note: string;
  };
  final: { title: string; sub: string; cta: string; emailLabel: string };
  footer: {
    pitch: string;
    explore: string;
    contact: string;
    region: string;
    based: string;
    langBtn: string;
    rights: string;
    privacy: string;
  };
  start: {
    title: string;
    sub: string;
    optional: string;
    fName: string;
    fCompany: string;
    fEmail: string;
    fPhone: string;
    fProjectType: string;
    fProjectTypeHelp: string;
    projectTypes: Record<ProjectType, string>;
    fDesc: string;
    fDescHelp: string;
    fDescPh: string;
    fBudget: string;
    fBudgetHelp: string;
    fTimeline: string;
    chooseOne: string;
    fExistingLink: string;
    fExistingLinkHelp: string;
    fExistingLinkPh: string;
    confidentialIntro: string;
    confidentialTitle: string;
    confidentialItems: string[];
    confidentialNote: string;
    consentPrefix: string;
    consentLinkText: string;
    consentSuffix: string;
    consentError: string;
    cta: string;
    sending: string;
    submitError: string;
    errorSummary: string;
    fieldErrorMessages: {
      required: string;
      too_short: string;
      too_long: string;
      invalid_email: string;
      invalid_locale: string;
      consent_required: string;
      invalid_format: string;
      invalid_value: string;
      invalid_url: string;
      budget_reload: string;
      invalid: string;
    };
    turnstileFailed: string;
    turnstileUnavailable: string;
    turnstileScriptError: string;
    turnstileRetry: string;
    privacy: string;
    sideTitle: string;
    sidePoints: { t: string; d: string }[];
    prepClarify: string;
    sideNote: string;
  };
  // The page behind the "Choose a call time" button in the acknowledgment email.
  book: {
    metaTitle: string;
    scheduleNote: string;
    bookedTitle: string;
    bookedBody: string; // contains {when}
    bookedBodyNoTime: string;
    manage: string;
    closedTitle: string;
    closedBody: string;
    unavailableTitle: string;
    unavailableBody: string;
    restart: string;
    errorTitle: string;
    errorBody: string;
    writeUs: string;
  };
  success: {
    badge: string;
    title: string;
    copy: string;
    scheduling: {
      title: string;
      intro: string;
      unavailable: string;
      errorTitle: string;
      errorBody: string;
      retry: string;
      loading: string;
      languageNote: string;
    };
    nextTitle: string;
    next: string[];
    nextBook: string;
    nextNoCalendar: string;
    home: string;
    note: string;
  };
  csArrentio: CaseStudyContent;
  csJameel: CaseStudyContent;
  csTaskaty: CaseStudyContent;
  csRentop: CaseStudyContent;
  csKwayes: CaseStudyContent;
  csWhhr: CaseStudyContent;
  csBudgetly: CaseStudyContent;
  csPmps: CaseStudyContent;
  csCircuitsCraft: CaseStudyContent;
  csOtj: CaseStudyContent;
  svcp: {
    title: string;
    sub: string;
    fitTitle: string;
    delivTitle: string;
    capsTitle: string;
    procTitle: string;
    relatedLabel: string;
    cta: string;
    cats: {
      name: string;
      desc: string;
      fit: string[];
      deliv: string[];
      caps: string[];
      proc: string[];
      // A published case study that shows this kind of work; omitted when there is none.
      related?: { slug: string; name: string; category: string };
    }[];
    note: string;
  };
  about: {
    title: string;
    sub: string;
    purposeTitle: string;
    purposeCopy: string;
    approachTitle: string;
    approachCopy: string;
    valuesTitle: string;
    values: { t: string; d: string }[];
    modelTitle: string;
    model: { t: string; d: string }[];
    regionTitle: string;
    regionCopy: string;
    ctaTitle: string;
    ctaBtn: string;
  };
  privacy: {
    title: string;
    sub: string;
    updated: string;
    // `note` is a paragraph shown under the section's list.
    sections: { title: string; body: string; list?: string[]; note?: string }[];
    processorsTitle: string;
    processors: { name: string; role: string }[];
    processorsNote: string;
    turnstileLinkText: string;
    contactTitle: string;
    contactCopy: string;
    contactEmail: string;
    disclaimer: string;
  };
  intern: {
    label: string;
    warn: string;
    lead: string;
    meta: { k: string; v: string }[];
    s: {
      summary: string;
      assumptions: string;
      users: string;
      platform: string;
      features: string;
      flow: string;
      visual: string;
      screens: string;
      phases: string;
      questions: string;
      risks: string;
      tech: string;
    };
    summary: string;
    assumptions: string[];
    users: string[];
    platform: string;
    features: string[];
    flow: string[];
    visual: string;
    screens: string[];
    phases: { t: string; d: string }[];
    questions: string[];
    risks: string[];
    tech: string[];
  };
}
