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

export type CaseStudy = {
  slug: string;
  title: string;
  image: string;
  date: string;
  route: string;
  difficulty: string;
  summary: string;
  body: string;
};

export type CoreRoute = {
  id: string;
  origin: string;
  destination: string;
  summary: string;
  tags: string[];
  /** Percentage coords in map viewBox 0–100 / 0–62 */
  from: { x: number; y: number };
  to: { x: number; y: number };
};

export type CasesSection = {
  title: string;
  subtitle: string;
  homeTitle: string;
  labels: {
    date: string;
    route: string;
    difficulty: string;
  };
  items: CaseStudy[];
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
      /** CSS object-position, e.g. "65% 50%" — shifts crop focus */
      objectPosition?: string;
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
    /** @deprecated prefer coreRoutes for the map UI */
    routes: string[];
    coreRoutes: CoreRoute[];
    viewScheduleCta: string;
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
    /** Carousel images for section 01 */
    heroSlides: string[];
    stats: { value: string; label: string }[];
    cargoTypes: { id: string; label: string; image: string }[];
    fleetVessels: { dwt: string; name: string; shipClass: string }[];
    supplyLinks: { id: string; label: string; image?: string }[];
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
  schedule: {
    title: string;
    subtitle: string;
    note: string;
    columns: {
      area: string;
      vessel: string;
      laycan: string;
      lp: string;
      dp: string;
    };
    viewCta: string;
  };
  contact: {
    title: string;
    subtitle: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    phone: string;
    emailLabel: string;
    email: string;
    wechatLabel: string;
    wechat: string;
    form: {
      title: string;
      fields: {
        name: string;
        company: string;
        email: string;
        phone: string;
        serviceType: string;
        message: string;
        captcha: string;
      };
      placeholders: {
        name: string;
        company: string;
        email: string;
        phone: string;
        message: string;
        captcha: string;
      };
      phonePrefix: string;
      serviceTypes: { value: string; label: string }[];
      submit: string;
      submitting: string;
      submitError: string;
      successTitle: string;
      successBody: string;
      emailInvalid: string;
      captchaInvalid: string;
      captchaRefresh: string;
      required: string;
    };
    info: {
      title: string;
      wechatScanHint: string;
      wechatQrAlt: string;
      badges: { title: string; description: string }[];
      responsePromise: string;
    };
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
      pol: string;
      pod: string;
      remarks: string;
      phone: string;
      captcha: string;
    };
    portHint: string;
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
    submitError: string;
    successTitle: string;
    successBody: string;
    reset: string;
  };
  faq: FaqSection;
  cases: CasesSection;
  footer: {
    rights: string;
    /** ICP 备案号，如 粤ICP备xxxxxxxx号 */
    icpBeian?: string;
    quickLinks: string;
    /** Footer-only links (may include pages not in top nav) */
    links: NavItem[];
  };
};
