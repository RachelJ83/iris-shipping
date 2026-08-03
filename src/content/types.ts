export type Locale = "zh" | "en";

export type NavItem = {
  href: string;
  label: string;
};

export type ServiceBlock = {
  id: string;
  title: string;
  body: string;
  images: string[];
};

export type FleetVessel = {
  name: string;
  specs: string[];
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
    intro: string;
    coreTitle: string;
    coreBody: string;
    corePoints: string[];
    emergingTitle: string;
    emergingBody: string;
    emergingPoints: string[];
    moreTitle: string;
    moreBody: string;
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
  footer: {
    rights: string;
    quickLinks: string;
  };
};
