import type { Metadata } from "next";
import type { Locale } from "@/content/types";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import { localePath } from "@/lib/i18n";

export type PageSeoKey =
  | "home"
  | "about"
  | "services"
  | "fleet"
  | "schedule"
  | "cases"
  | "faq"
  | "contact"
  | "quote";

const pageSeo: Record<
  PageSeoKey,
  { path: string; zh: { title: string; description: string }; en: { title: string; description: string } }
> = {
  home: {
    path: "",
    zh: {
      title: "艾瑞斯航运 | 散杂船 · 滚装 · 南美西与非洲航线",
      description:
        "艾瑞斯航运成立于2015年，专注中国至南美西岸、加勒比、西非及东南亚的散杂船、滚装与项目物流，提供船期、订舱与端到端供应链服务。",
    },
    en: {
      title: "IRIS Shipping | Breakbulk, Ro-Ro & Project Logistics",
      description:
        "IRIS Shipping — breakbulk, Ro-Ro and project logistics from China to West Coast South America, the Caribbean, West Africa and Southeast Asia.",
    },
  },
  about: {
    path: "about",
    zh: {
      title: "关于我们 | 艾瑞斯航运",
      description:
        "了解艾瑞斯航运：全球视野、散杂与重吊物流优势、自有运力与端到端供应链服务能力。",
    },
    en: {
      title: "About Us | IRIS Shipping",
      description:
        "About IRIS Shipping — global vision, breakbulk and heavy-lift expertise, vessel investment and end-to-end supply chain capabilities.",
    },
  },
  services: {
    path: "services",
    zh: {
      title: "业务服务 | 散杂船 · 滚装 · 租船 · OOG · 空运",
      description:
        "艾瑞斯航运提供散杂船运输、滚装与 MAFI、散货租船、OOG 特种柜、空运及全球供应链一站式服务。",
    },
    en: {
      title: "Services | Breakbulk, Ro-Ro, Chartering & OOG",
      description:
        "Breakbulk shipping, Ro-Ro & MAFI, bulk chartering, OOG special containers, air freight and global supply chain solutions from IRIS Shipping.",
    },
  },
  fleet: {
    path: "fleet",
    zh: {
      title: "船舶投资 | 艾瑞斯航运船队",
      description:
        "艾瑞斯航运自有散货船运力介绍：MV CBL SPRING、MV CBL SUMMER 及持续扩展计划。",
    },
    en: {
      title: "Our Fleet | IRIS Shipping",
      description:
        "IRIS Shipping owned dry bulk fleet — MV CBL SPRING, MV CBL SUMMER, with ongoing capacity expansion.",
    },
  },
  schedule: {
    path: "schedule",
    zh: {
      title: "船期表 | 远东至南美西 / 非洲等航线",
      description:
        "查看艾瑞斯航运近期船期：远东至南美西岸、东岸、非洲与加勒比等航线，舱位以询价确认为准。",
    },
    en: {
      title: "Sailing Schedule | Far East to WCSA & Africa",
      description:
        "Latest IRIS Shipping sailings from the Far East to West/East Coast South America, Africa and the Caribbean. Space subject to booking confirmation.",
    },
  },
  cases: {
    path: "cases",
    zh: {
      title: "精选案例 | 艾瑞斯航运项目运输",
      description:
        "艾瑞斯航运精选运输案例：搅拌车、门机、风电设备、卷钢等出运南美等核心航线。",
    },
    en: {
      title: "Case Display | IRIS Shipping",
      description:
        "Selected IRIS Shipping shipments — mixer trucks, gantry cranes, wind equipment and more on core trade lanes.",
    },
  },
  faq: {
    path: "faq",
    zh: {
      title: "常见问题 | 散杂船运费、船期与航线",
      description:
        "散杂船运费如何计算、船期如何保障、南美西装港为何多在华北等常见问题解答。",
    },
    en: {
      title: "FAQ | Breakbulk Freight, Laycan & Routes",
      description:
        "FAQ on breakbulk freight (W/M), sailing schedules and Laycan, and why South America westbound loadings often start in North China.",
    },
  },
  contact: {
    path: "contact",
    zh: {
      title: "联系我们 | 艾瑞斯航运",
      description:
        "联系艾瑞斯航运：深圳总部地址、电话与邮箱，欢迎垂询航线、运力与项目运输方案。",
    },
    en: {
      title: "Contact | IRIS Shipping",
      description:
        "Contact IRIS Shipping in Shenzhen for freight inquiries, vessel capacity and project cargo solutions.",
    },
  },
  quote: {
    path: "quote",
    zh: {
      title: "获取报价 | 艾瑞斯航运",
      description:
        "在线提交货物与航线信息，艾瑞斯航运团队将尽快为您提供报价与运输方案。",
    },
    en: {
      title: "Get a Quote | IRIS Shipping",
      description:
        "Submit cargo and routing details for a quotation from the IRIS Shipping team.",
    },
  },
};

export function buildPageMetadata(
  locale: Locale,
  key: PageSeoKey,
  extras?: { title?: string; description?: string; pathSuffix?: string },
): Metadata {
  const entry = pageSeo[key];
  const copy = locale === "en" ? entry.en : entry.zh;
  const title = extras?.title ?? copy.title;
  const description = extras?.description ?? copy.description;
  const path = localePath(
    locale,
    extras?.pathSuffix ? `${entry.path}/${extras.pathSuffix}` : entry.path,
  );
  const url = absoluteUrl(path);
  const zhPath = localePath(
    "zh",
    extras?.pathSuffix ? `${entry.path}/${extras.pathSuffix}` : entry.path,
  );
  const enPath = localePath(
    "en",
    extras?.pathSuffix ? `${entry.path}/${extras.pathSuffix}` : entry.path,
  );

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": absoluteUrl(zhPath),
        en: absoluteUrl(enPath),
        "x-default": absoluteUrl(zhPath),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "zh_CN",
      url,
      siteName: "IRIS Shipping",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "IRIS Shipping",
    alternateName: ["艾瑞斯航运", "IRIS SHIPPING", "深圳艾瑞斯工程物流有限公司"],
    url: SITE_URL,
    logo: absoluteUrl("/images/logo-iris.png"),
    email: "mkt@irisshipping.cn",
    telephone: "+86-755-23761863",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Room 1409, Building 5A, Longguang Jiuzuan Business Center, Longhua District",
      addressLocality: "Shenzhen",
      addressCountry: "CN",
    },
    sameAs: [],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "IRIS Shipping",
    alternateName: "艾瑞斯航运",
    url: SITE_URL,
    inLanguage: ["zh-CN", "en"],
    publisher: {
      "@type": "Organization",
      name: "IRIS Shipping",
    },
  };
}
