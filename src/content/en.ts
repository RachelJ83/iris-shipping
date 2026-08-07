import type { Dictionary } from "./types";
import { faqEn } from "./faq.en";

export const en: Dictionary = {
  meta: {
    title: "IRIS SHIPPING | 艾瑞斯航运",
    description:
      "Founded in 2015, IRIS SHIPPING provides breakbulk shipping from China to Central & South America, the Caribbean, Africa and Southeast Asia, plus project logistics and bulk chartering.",
  },
  brand: {
    nameZh: "艾瑞斯航运",
    nameEn: "IRIS SHIPPING",
    slogan: "SERVICE IMPROVES QUALITY, PROFESSIONAL CREATES VALUE",
  },
  nav: [
    { href: "", label: "Home" },
    { href: "about", label: "About" },
    { href: "services", label: "Services" },
    { href: "fleet", label: "Fleet" },
    { href: "faq", label: "FAQ" },
    { href: "contact", label: "Contact" },
  ],
  topbar: {
    phone: "Phone TBD",
    email: "Email TBD",
    location: "Longhua, Shenzhen · Jiuzuan 5A-1409",
  },
  cta: {
    primary: "Request Quote",
    secondary: "View More",
    contact: "Contact Us",
    quote: "Get A Quote",
  },
  home: {
    heroEyebrow: "Service Improves Quality, Professional Creates Value",
    heroTitle: "We Provide Highest Quality Freight Services",
    heroSubtitle:
      "Founded in 2015, IRIS SHIPPING focuses on breakbulk shipping from China to Central & South America, the Caribbean, Africa and Southeast Asia — plus project logistics and bulk chartering.",
    heroSlides: [
      {
        src: "/images/hero1-v2.png",
        alt: "Cargo ship at sunset",
        title: "HEAVY LIFTS MADE LIGHT — A CLEAR PATH AHEAD",
        subtitle:
          "Your trusted partner for global heavy-lift, breakbulk, and high-difficulty project cargo shipping.",
        tags: [
          "Maximal Payload Capacity",
          "100% Cargo Safety Guarantee",
          "Customized Heavy-Lift Solutions",
        ],
      },
      {
        src: "/images/hero2-v2.png",
        alt: "Aerial view of ship bow",
        title: "CARRYING THE WEIGHT OF YOUR TRUST",
        subtitle:
          "Connecting global ports with specialized fleet capabilities, precise scheduling, and seamless execution.",
        tags: [
          "Global Route Network",
          "Precision Vessel Scheduling",
          "End-to-End Port Execution",
        ],
      },
      {
        src: "/images/hero3-v4.jpg",
        alt: "Cargo ship with airplane shadow — ocean-air logistics",
        title: "CONNECTING THE WORLD, BUILDING THE FUTURE.",
        subtitle:
          "Integrating ocean freight, air cargo, and heavy-lift logistics into a seamless end-to-end network.",
        tags: [
          "Ocean-Air Multimodal Transport",
          "Global Door-to-Door Execution",
          "Customized Project Logistics",
        ],
      },
    ],
    servicesTitle: "Global Logistics Services",
    servicesSubtitle:
      "Break bulk, RORO, bulk chartering, OOG, air freight and supply chain — one integrated platform.",
    servicesCta: "View All Services",
    serviceCards: [
      {
        title: "Break Bulk",
        lines: ["BREAK BULK"],
        image: "/images/services/service-break-bulk.jpg",
        href: "services#break-bulk",
      },
      {
        title: "RORO Transportation",
        lines: ["RORO"],
        image: "/images/services/service-roro.jpg",
        href: "services#roro",
      },
      {
        title: "Bulk Chartering",
        lines: ["BULK CHARTERING"],
        image: "/images/services/service-bulk-chartering.jpg",
        href: "services#bulk-chartering",
      },
      {
        title: "OOG Special Containers",
        lines: ["OOG"],
        image: "/images/services/service-oog.jpg",
        href: "services#oog",
      },
      {
        title: "Air Freight",
        lines: ["AIR FREIGHT"],
        image: "/images/services/service-air-freight.jpg",
        href: "services#air-freight",
      },
      {
        title: "Supply Chain Service",
        lines: ["SUPPLY CHAIN"],
        image: "/images/services/service-supply-chain.jpg",
        href: "services#supply-chain",
      },
    ],
    aboutTitle: "ABOUT IRIS SHIPPING",
    aboutBody:
      "Founded in 2015, IRIS Shipping has dedicated over a decade to mastering ocean freight, breakbulk, and multimodal logistics. We deliver precise, reliable, and end-to-end supply chain solutions tailored to your global trade needs.",
    aboutCta: "LEARN MORE",
    routesTitle: "Core Routes",
    routes: [
      "China → West Coast South America (key strength)",
      "China → West Africa breakbulk",
      "South China → Southeast Asia voyage charter",
      "Shenzhen OOG special containers · Europe / Med",
    ],
    fleetPreviewTitle: "Our Fleet",
    fleetPreviewBody:
      "Two owned vessels today: Supramax 53,378 DWT and Kamsarmax 82,612 DWT — with continued fleet expansion ahead.",
    partnersTitle: "Partners",
    emergingTitle: "Emerging Segments",
    emergingBody:
      "International bulk chartering is a focus for the years ahead, with steady services on China–Southeast Asia and Southeast Asia–China / Middle East lanes.",
    opportunityTitle:
      "WE OPEN UNLIMITED OPPORTUNITIES FOR THE DEVELOPMENT OF YOUR BUSINESS!",
    opportunityBody:
      "With IRIS Shipping, your business gains extra opportunities for faster development worldwide. Watch the video below to learn more about our partnership and capabilities.",
    stats: [
      { value: 10, suffix: "+", label: "Professional experience" },
      { value: 30, suffix: "mln+", label: "Tons of cargo transported" },
      { value: 200, suffix: "+", label: "Partners worldwide" },
    ],
  },
  about: {
    title: "About Us",
    intro:
      "Connecting oceans — delivering bulk and heavy-lift logistics worldwide",
    heroImage: "",
    stats: [
      { value: "10+", label: "Years Experience" },
      { value: "135,000+", label: "DWT Total Capacity" },
      { value: "NVOCC", label: "Certified" },
      { value: "4", label: "Core Trade Routes" },
    ],
    cargoTypes: [
      { id: "machinery", label: "Heavy Machinery" },
      { id: "project", label: "Project Cargo" },
      { id: "steel", label: "Steel Products" },
      { id: "nev", label: "New Energy Vehicles" },
    ],
    fleetVessels: [
      { dwt: "53,378 DWT", name: "Supramax" },
      { dwt: "82,612 DWT", name: "Kamsarmax" },
    ],
    supplyLinks: [
      { id: "ocean", label: "Ocean" },
      { id: "air", label: "Air" },
      { id: "warehouse", label: "Warehousing" },
      { id: "customs", label: "Customs" },
      { id: "truck", label: "Trucking" },
      { id: "lastmile", label: "Last-Mile" },
    ],
    sections: [
      {
        index: "01",
        titleZh: "品牌概述",
        titleEn: "OUR STORY",
        headlineZh: "立足全球，打造一站式综合航运",
        headlineEn:
          "Building one-stop maritime solutions with a global footprint",
        bodyZh:
          "艾瑞斯航运（IRIS SHIPPING）成立十余年来，始终深耕全球航运与物流领域。我们以强劲的资产实力与灵活的运力资源为支撑，已发展成为集大宗散杂货运输、集装箱特种柜、国际租船运营及全链条供应链管理于一体的综合性航运企业。我们不仅连接港口，更通过专业的物流节点协同，为客户的全球贸易保驾护航。",
        bodyEn:
          "For over a decade, IRIS SHIPPING has been deeply rooted in global shipping and logistics. Backed by strong assets and flexible fleet capacity, we have evolved into a comprehensive shipping enterprise integrating breakbulk transport, containerized OOG cargo, international chartering operations, and end-to-end supply chain management. We do more than connect ports—we safeguard global trade through precision-driven logistics execution.",
      },
      {
        index: "02",
        titleZh: "核心优势",
        titleEn: "CORE CAPABILITIES",
        headlineZh: "精通大件与特种运输，深耕核心航线",
        headlineEn:
          "Specialized cargo expertise on our core trade lanes",
        bodyZh:
          "我们长期专注于中国至中南美、加勒比、非洲及东南亚等核心航线的散杂船运输。凭借在南美西航线（Pacific Basin 直接订舱窗口）与深圳 OOG 特种柜（欧地航线）的绝对资源优势，我们能为重点货类提供定制装载与全程保障方案。",
        bodyEn:
          "We specialize in breakbulk shipping from China to Central & South America, the Caribbean, Africa, and Southeast Asia. Leveraging West Coast South America resources and Shenzhen OOG capabilities for Europe/Mediterranean, we deliver tailored stowage and end-to-end assurance for key cargo types.",
      },
      {
        index: "03",
        titleZh: "自持运力",
        titleEn: "FLEET & OPERATIONS",
        headlineZh: "双重赋能，保障航线稳定性",
        headlineEn: "Dual capacity that secures route reliability",
        bodyZh:
          "为提升航线稳定性与控力，公司投资运营两艘重型大宗散货船。结合自持运力与动态租船（OP），我们在中国 ↔ 东南亚、东南亚 ↔ 中东等大宗散货航线上实现了高频、稳定运行，业务涵盖菜粕、化肥、焦炭及钢坯等大宗物资，为全球客户提供极具竞争力的承运保障。",
        bodyEn:
          "To ensure route stability and operational control, IRIS SHIPPING owns and operates two heavy bulk carriers. Integrating owned assets with flexible chartering, we maintain active bulk operations across China–Southeast Asia and Southeast Asia–Middle East trade lanes, efficiently handling agricultural products, fertilizers, coke, and steel billets.",
      },
      {
        index: "04",
        titleZh: "全链服务",
        titleEn: "GLOBAL NETWORK",
        headlineZh: "端到端协同，助力客户降本增效",
        headlineEn: "End-to-end synergy that cuts cost and complexity",
        bodyZh:
          "依托多元化的业务矩阵，我们全面整合全链条资源。从货物起运到最终交付，实现全程可视与多节点协同，为不同行业客户定制最具性价比的供应链方案，简化跨境贸易流程，真正践行“服务提升品质，专业造就价值”。",
        bodyEn:
          'Integrating multimodal resources into one matrix, we craft end-to-end customized supply chain solutions. From origin to destination, we ensure complete visibility and cross-node synergy, optimizing costs and simplifying cross-border trade under our core commitment: "Service Improves Quality, Professional Creates Value."',
      },
    ],
  },
  services: {
    title: "Services",
    subtitle:
      "Break bulk, RORO, bulk chartering, OOG, air freight and supply chain — reliable one-stop solutions for global trade.",
    blocks: [
      {
        id: "break-bulk",
        title: "Break Bulk",
        body: "IRIS Shipping specializes in ocean break-bulk transportation for unpacked, irregular and non-standard oversized cargoes. From steel products and jumbo-bag goods to steel structures, heavy-lift pieces and naked break-bulk cargo, we match vessel types and stowage plans to cargo characteristics — delivering safe, controllable and traceable cross-border moves. Our core lanes focus on South America and Africa, with highly adaptable execution for complex project requirements.",
        highlights: [
          "Steel, jumbo bags, steel structures, heavy-lift and naked break-bulk",
          "Built for unpacked, irregular and out-of-gauge cargo",
          "Key routes: South America and Africa",
          "Customized stowage, lashing and port operations",
        ],
        images: [
          "/images/services/detail-break-bulk-1.jpg",
          "/images/services/detail-break-bulk-2.jpg",
        ],
      },
      {
        id: "roro",
        title: "RORO Transportation",
        body: "We provide RORO transportation for self-propelled and rollable cargoes including vehicles, construction machinery and tracked equipment. With mature RORO lane resources and experienced operations, we deliver efficient loading/unloading and stable, secure door-to-door ocean moves with dependable transit times.",
        highlights: [
          "Vehicles, construction machinery and tracked equipment",
          "Mature RORO routes and specialist operations teams",
          "Efficient loading/unloading with secure carriage",
          "Stable schedules and high cargo safety",
        ],
        images: [
          "/images/services/detail-roro-1.jpg",
          "/images/services/detail-roro-2.jpg",
        ],
      },
      {
        id: "bulk-chartering",
        title: "Bulk Chartering",
        body: "Leveraging owned vessels and quality shipowner partnerships, IRIS Shipping provides customized full-vessel and voyage chartering services for dry bulk cargoes such as ores, construction materials and grains. By flexibly matching cargo volume, schedule and voyage profile, we help customers control logistics costs while improving execution certainty.",
        highlights: [
          "Owned fleet plus trusted shipowner network",
          "Customized full-vessel / voyage charter solutions",
          "Ideal for ores, building materials, grains and other dry bulk",
          "Flexible volume–voyage matching for cost control",
        ],
        images: [
          "/images/services/detail-bulk-chartering-1.jpg",
          "/images/services/detail-bulk-chartering-2.jpg",
        ],
      },
      {
        id: "oog",
        title: "OOG Special Containers",
        body: "IRIS Shipping professionally handles out-of-gauge and overweight special-container cargoes — including over-width, over-height, over-length and overweight shipments. We manage full-process services from lashing and trucking to routing and customs support, solving complex ocean-transport challenges for special and non-standard cargo.",
        highlights: [
          "Over-width / over-height / over-length / overweight cargo",
          "Professional lashing and transport engineering",
          "Trucking, routing and customs clearance support",
          "One-stop solutions for special non-standard ocean freight",
        ],
        images: [
          "/images/services/detail-oog-1-v2.jpg",
          "/images/services/detail-oog-2.jpg",
        ],
      },
      {
        id: "air-freight",
        title: "Air Freight",
        body: "Our US dedicated line and one-stop international air freight service cover general and special cargo cross-border forwarding. Partnered with major airlines and stable channel capacity, we deliver fast transit times and controlled execution for urgent cross-border logistics needs.",
        highlights: [
          "US dedicated lane and global air forwarding",
          "General cargo and special commodities",
          "Major airline partnerships with stable capacity",
          "Fast transit for time-critical shipments",
        ],
        images: [
          "/images/services/detail-air-freight-2.jpg",
          "/images/services/detail-air-freight-1.jpg",
        ],
      },
      {
        id: "supply-chain",
        title: "Supply Chain Service",
        body: "We integrate ocean freight, air freight, warehousing, customs clearance, trucking and last-mile distribution into one customized international supply-chain platform. End-to-end visibility and coordinated control — from origin to delivery — help customers reduce total cost, improve efficiency and simplify cross-border trade processes.",
        highlights: [
          "Ocean, air, warehouse, customs, trucking and distribution in one network",
          "End-to-end process control and milestone coordination",
          "Industry- and cargo-specific supply-chain design",
          "Lower cost, higher efficiency, simpler cross-border operations",
        ],
        images: [
          "/images/services/detail-supply-chain-2.jpg",
          "/images/services/detail-supply-chain-1.jpg",
        ],
      },
    ],
  },
  fleet: {
    title: "Our Fleet",
    subtitle:
      "IRIS currently owns two self-operated vessels and will continue to expand its fleet scale in the future.",
    vessels: [
      {
        name: "MV CBL SPRING",
        specs: [
          "BULK CARRIER · HKG FLAG · BLT 2009",
          "53,378 MT DWT ON 12.54M SSW · TPC 57 MT",
          "LOA/BM 189.9M / 32.26M",
          "INTERNATIONAL GROSS/NET: 32,505 / 17,674",
          "5/5 HO/HA · GRAIN 65,752 CBM / BALE 64,837 CBM",
          "4×36 T CRANES + 4×13 CBM GRABS",
        ],
      },
      {
        name: "MV CBL SUMMER",
        specs: [
          "BULK CARRIER · HKG FLAG · BLT 2008",
          "82,612 MT DWT ON 14.429M DRAFT",
          "LOA/BM 229M / 32.25M",
          "7/7 HO/HA · 99,308 CBM GRAIN",
          "MAN B&W 7S50MC-C 13,142 BHP",
          "Generators: 3 × 390 KW · LDT Abt 11,168 mt",
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    subtitle: "Reach out for routing, capacity and project cargo solutions.",
    addressLabel: "Address",
    address:
      "Room 1409, Building 5A, Longguang Jiuzuan Business Center, Longhua District, Shenzhen, Guangdong 518131",
    partnersLabel: "Partners",
    partners: ["PACIFIC BASIN", "COSCO", "TOPSHEEN"],
  },
  quote: {
    title: "Request a Quote",
    subtitle:
      "Share your cargo and routing details — our team will get back to you shortly.",
    sections: {
      contact: "Contact Information",
      cargo: "Cargo & Routing",
      schedule: "Timeline & Remarks",
    },
    fields: {
      company: "Company Name",
      pic: "PIC",
      phone: "Phone Number",
      email: "Email Address",
      cargo: "Cargo Description",
      quantity: "Quantity",
      weight: "Total Weight (MT)",
      volume: "Total Volume (CBM)",
      pol: "Port of Loading (POL)",
      pod: "Port of Discharge (POD)",
      ldTerm: "L/D Term",
      readyDate: "Cargo Ready Date",
      remarks: "Special Requirements / Remarks",
      attachments: "Upload Documents",
      captcha: "Verification",
    },
    placeholders: {
      cargo: "e.g., Transformer, Boiler",
      quantity: "Pcs or Units",
      weight: "e.g., 125.5",
      volume: "e.g., 350.0",
      port: "City or Port",
      remarks: "e.g., OOG dimensions, lifting points, DG class…",
      phone: "Mobile number",
      captcha: "Enter the code shown",
    },
    ldOptions: [
      { value: "FILO", label: "FILO (Free In / Liner Out)" },
      { value: "LIFO", label: "LIFO (Liner In / Free Out)" },
      { value: "FIO", label: "FIO (Free In / Free Out)" },
      {
        value: "FLT",
        label: "FLT (Full Liner Terms — carrier loads & discharges)",
      },
      { value: "Other", label: "Other (please specify in remarks)" },
    ],
    attachmentsHint:
      "Upload packing lists, cargo photos or technical drawings for a more accurate quote.",
    attachmentsTypes: "PDF / JPG / PNG / DOC, max 10MB per file",
    attachmentsButton: "📎 Upload Documents",
    attachmentsRemove: "Remove",
    emailInvalid: "Invalid email format. Please use name@company.com",
    phonePrefix: "+86",
    captchaInvalid: "Incorrect verification code. Please try again.",
    captchaRefresh: "Refresh",
    privacy:
      "Your information is secure and will only be used for this quotation.",
    required: "Required",
    optional: "Optional",
    submit: "Submit RFQ",
    submitting: "Submitting…",
    successTitle: "Thank you!",
    successBody:
      "Our Iris Project Logistics team will contact you within 2-4 hours.",
    reset: "Submit another request",
  },
  faq: faqEn,
  footer: {
    rights: "© IRIS SHIPPING. All rights reserved.",
    quickLinks: "Quick Links",
  },
};
