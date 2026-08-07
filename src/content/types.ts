export type Locale = "zh" | "en";

export type NavItem = {
  href: string;
  label: string;
};

export type ServiceBlock = {
  id: string;
  title: string;
  body: string;
  /** Optional bullet points for the detail page */
  highlights?: string[];
  images: string[];
};

export type FleetVessel = {
  name: string;
  specs: string[];
};

export type FaqItem = {
  id: string;
  q: string;
  a: string;
};

export type FaqSection = {
  title: string;
  subtitle: string;
  homeTitle: string;
  homeCta: string;
  /** Item ids shown on the homepage teaser */
  homeIds: string[];
  items: FaqItem[];
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    nameZh: string;
    nameEn: string;
    slogan: string;
  };
  nav: NavItem[];
  topbar: {
    phone: string;
    email: string;
    location: string;
  };
  cta: {
    primary: string;
    secondary: string;
    contact: string;
    quote: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroSlides: {
      src: string;
      alt: string;
      title: string;
      subtitle: string;
      tags: string[];
    }[];
    servicesTitle: string;
    servicesSubtitle: string;
    servicesCta: string;
    serviceCards: {
      title: string;
      lines: string[];
      image: string;
      href: string;
    }[];
    aboutTitle: string;
    aboutBody: string;
    aboutCta: string;
    routesTitle: string;
    routes: string[];
    fleetPreviewTitle: string;
    fleetPreviewBody: string;
    partnersTitle: string;
    emergingTitle: string;
    emergingBody: string;
    opportunityTitle: string;
    opportunityBody: string;
    stats: {
      value: number;
      suffix: string;
      label: string;
    }[];
  };
  about: {
    title: string;
    /** Banner lead under the page title */
    intro: string;
    /** Visual for section 01 — empty string shows placeholder */
    heroImage: string;
    stats: { value: string; label: string }[];
    cargoTypes: { id: string; label: string }[];
    fleetVessels: { dwt: string; name: string }[];
    supplyLinks: { id: string; label: string }[];
    sections: {
      index: string;
      titleZh: string;
      titleEn: string;
      headlineZh: string;
      headlineEn: string;
      bodyZh: string;
      bodyEn: string;
    }[];
  };
  services: {
    title: string;
    subtitle: string;
    blocks: ServiceBlock[];
  };
  fleet: {
    title: string;
    subtitle: string;
    vessels: FleetVessel[];
  };
  contact: {
    title: string;
    subtitle: string;
    addressLabel: string;
    address: string;
    partnersLabel: string;
    partners: string[];
  };
  quote: {
    title: string;
    subtitle: string;
    sections: {
      contact: string;
      cargo: string;
      schedule: string;
    };
    fields: {
      company: string;
      pic: string;
      phone: string;
      email: string;
      cargo: string;
      quantity: string;
      weight: string;
      volume: string;
      pol: string;
      pod: string;
      ldTerm: string;
      readyDate: string;
      remarks: string;
      attachments: string;
      captcha: string;
    };
    placeholders: {
      cargo: string;
      quantity: string;
      weight: string;
      volume: string;
      port: string;
      remarks: string;
      phone: string;
      captcha: string;
    };
    ldOptions: { value: string; label: string }[];
    attachmentsHint: string;
    attachmentsTypes: string;
    attachmentsButton: string;
    attachmentsRemove: string;
    emailInvalid: string;
    phonePrefix: string;
    captchaInvalid: string;
    captchaRefresh: string;
    privacy: string;
    required: string;
    optional: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    reset: string;
  };
  faq: FaqSection;
  footer: {
    rights: string;
    quickLinks: string;
  };
};
