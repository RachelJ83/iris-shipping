import type { Dictionary } from "./types";
import { casesEn } from "./cases.en";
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
    slogan: "SERVICE DRIVES QUALITY, EXPERTISE DELIVERS VALUE",
  },
  nav: [
    { href: "", label: "Home" },
    { href: "about", label: "About" },
    { href: "services", label: "Services" },
    { href: "fleet", label: "Fleet" },
    { href: "schedule", label: "Schedule" },
    { href: "contact", label: "Contact" },
  ],
  topbar: {
    phone: "86-755-23761863",
    email: "mkt@irisshipping.cn",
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
        title: "MOVE THE UNMOVABLE",
        subtitle:
          "Your trusted partner for global heavy-lift, breakbulk, and high-difficulty project cargo shipping.",
        tags: [
          "Maximal Payload Capacity",
          "100% Cargo Safety Guarantee",
          "Customized Heavy-Lift Solutions",
        ],
        objectPosition: "68% 48%",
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
      "Breakbulk, Ro-Ro, bulk chartering, OOG, air freight and supply chain — one integrated platform.",
    servicesCta: "View All Services",
    serviceCards: [
      {
        title: "Breakbulk Shipping",
        lines: ["BREAKBULK", "SHIPPING"],
        image: "/images/services/service-break-bulk.jpg",
        href: "services#break-bulk",
      },
      {
        title: "Ro-Ro Shipping",
        lines: ["RO-RO SHIPPING"],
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
        title: "OOG & Special Containers",
        lines: ["OOG & SPECIAL", "CONTAINERS"],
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
        title: "Global Supply Chain Solutions",
        lines: ["GLOBAL SUPPLY CHAIN", "SOLUTIONS"],
        image: "/images/services/service-supply-chain.jpg",
        href: "services#supply-chain",
      },
    ],
    aboutTitle: "ABOUT US",
    aboutBody:
      "With over a decade of industry expertise, IRIS Shipping is a premier integrated maritime and logistics provider. Backed by solid asset strength and flexible fleet capacity, we specialize in breakbulk cargo, OOG containers, chartering operations, and end-to-end supply chain management.",
    aboutCta: "LEARN MORE",
    routesTitle: "Core Routes",
    routes: [
      "China → West Coast South America (key strength)",
      "China → West Africa breakbulk",
      "South China → Southeast Asia voyage charter",
      "Shenzhen OOG special containers · Europe / Med",
    ],
    coreRoutes: [
      {
        id: "wcsa",
        origin: "China",
        destination: "West Coast South America",
        summary:
          "Flagship corridor for steel, jumbo bags, equipment and project breakbulk.",
        tags: ["Steel", "Jumbo bags", "Project cargo", "Machinery"],
        from: { x: 74.2, y: 27.0 },
        to: { x: 28.5, y: 38.5 },
      },
      {
        id: "waf",
        origin: "China",
        destination: "West Africa",
        summary:
          "Breakbulk services for vehicles, construction equipment and dry cargo.",
        tags: ["Vehicles", "Machinery", "Breakbulk"],
        from: { x: 74.2, y: 27.0 },
        to: { x: 46, y: 35 },
      },
      {
        id: "sea",
        origin: "South China",
        destination: "Southeast Asia",
        summary:
          "Voyage charters matched to volume and schedule for regional dry bulk and projects.",
        tags: ["Voyage charter", "Dry bulk"],
        from: { x: 74.2, y: 27.0 },
        to: { x: 76.5, y: 37 },
      },
      {
        id: "eu-med",
        origin: "Shenzhen",
        destination: "Europe / Mediterranean",
        summary:
          "OOG special containers and out-of-gauge cargo with securing and routing support.",
        tags: ["OOG", "Special containers"],
        from: { x: 74.2, y: 27.0 },
        to: { x: 53, y: 23 },
      },
    ],
    viewScheduleCta: "View schedule",
    fleetPreviewTitle: "Our Fleet",
    fleetPreviewBody:
      "Two owned vessels today: Supramax 53,378 DWT and Kamsarmax 82,612 DWT — with continued fleet expansion ahead.",
    partnersTitle: "Partners",
    emergingTitle: "Emerging Segments",
    emergingBody:
      "International bulk chartering is a focus for the years ahead, with steady services on China–Southeast Asia and Southeast Asia–China / Middle East lanes.",
    opportunityTitle:
      "ACCELERATE GLOBAL EXPANSION WITH OUR OWNED FLEET & INTEGRATED LOGISTICS",
    opportunityBody:
      "Efficient worldwide access, securing logistics corridors for cross-border trade. Combining owned capacity with deep operational experience, we safeguard your global business expansion.",
    stats: [
      { value: 10, suffix: "+", label: "Professional experience" },
      { value: 30, suffix: "mln+", label: "Tons of cargo transported" },
      { value: 200, suffix: "+", label: "Partners worldwide" },
    ],
  },
  about: {
    title: "ABOUT US",
    intro:
      "Connecting Global Oceans — Delivering Reliable Bulk & Heavy-Lift Logistics Worldwide",
    heroSlides: [
      "/images/about-main1.jpg",
      "/images/about-main2.jpg",
      "/images/about-main3.jpg",
    ],
    stats: [
      { value: "10+", label: "Years Experience" },
      { value: "135,000+", label: "DWT Total Capacity" },
      { value: "NVOCC", label: "Certified" },
      { value: "4+", label: "Core Trade Routes" },
    ],
    cargoTypes: [
      { id: "steel", label: "Steel Products", image: "/images/about-steel.jpg" },
      { id: "machinery", label: "Heavy Machinery", image: "/images/about-machine.jpg" },
      { id: "commercial-vehicle", label: "Commercial Vehicles", image: "/images/about-vehicle.jpg" },
      { id: "project", label: "Project Cargo", image: "/images/about-large.jpg" },
    ],
    fleetVessels: [
      { dwt: "53,378 DWT", name: "Supramax" },
      { dwt: "82,612 DWT", name: "Kamsarmax" },
    ],
    supplyLinks: [
      { id: "ocean", label: "Ocean", image: "/images/about-sea.jpg" },
      { id: "air", label: "Air", image: "/images/about-air.jpg" },
      { id: "warehouse", label: "Warehousing", image: "/images/about-warehouse.jpg" },
      { id: "customs", label: "Customs", image: "/images/about-custom.jpg" },
      { id: "truck", label: "Trucking", image: "/images/about-road.jpg" },
      { id: "lastmile", label: "Last-Mile", image: "/images/about-dispatch.jpg" },
    ],
    sections: [
      {
        index: "01",
        titleZh: "品牌概述",
        titleEn: "BRAND OVERVIEW",
        headlineZh: "全球视野，综合海运卓越",
        headlineEn: "Global Vision, Integrated Ocean Shipping Excellence",
        bodyZh:
          "艾瑞斯航运深耕海运十余年，已成为领先的综合物流服务商。依托坚实的资产实力与灵活的运力配置，我们提供覆盖散杂货运输、OOG 特种柜、船舶租用及全球供应链管理的端到端解决方案。",
        bodyEn:
          "With over a decade of maritime expertise, IRIS Shipping has established itself as a premier integrated logistics provider. Backed by robust asset strength and flexible fleet capacity, we deliver end-to-end solutions spanning breakbulk transport, OOG special containers, vessel chartering, and global supply chain management.",
      },
      {
        index: "02",
        titleZh: "核心优势",
        titleEn: "CORE ADVANTAGES",
        headlineZh: "深耕战略航线，精通特种货物",
        headlineEn: "Specialized Cargo Expertise Across Strategic Trade Routes",
        bodyZh:
          "我们专注中国至南美、加勒比、非洲及东南亚等关键贸易走廊的散杂船运输。作为多家主流散杂船东的直接订舱代理，并具备突出的超限货（OOG）与 MAFI 滚装拖车能力，可为复杂货物提供灵活且具竞争力的运输方案。",
        bodyEn:
          "We specialize in breakbulk shipping along key trade corridors connecting China to South America, the Caribbean, Africa, and Southeast Asia. As a direct booking agent for major breakbulk carriers, alongside strong OOG (Out of Gauge) and MAFI roll-trailer capabilities, we offer versatile and competitive shipping options tailored to complex cargo needs.",
      },
      {
        index: "03",
        titleZh: "自持运力",
        titleEn: "OWNED FLEET & CAPACITY",
        headlineZh: "双轮驱动船队运营，保障船期稳定",
        headlineEn: "Dual-Engine Fleet Operations for Maximum Schedule Reliability",
        bodyZh:
          "为确保船期稳定与运营掌控，我们自有并运营两艘干散货船。结合自有船舶与动态租船，在中国 ↔ 东南亚、东南亚 ↔ 中东航线上保持高频服务，为菜粕、化肥、焦炭、钢坯等大宗商品提供可靠运输。",
        bodyEn:
          "To ensure schedule stability and operational control, we own and operate two dry bulk carriers. Combining owned vessels with dynamic chartering, we maintain high-frequency service across China ↔ Southeast Asia and Southeast Asia ↔ Middle East trade lanes—delivering reliable transport for bulk commodities including meal, fertilizers, coke, and steel billets.",
      },
      {
        index: "04",
        titleZh: "全链服务",
        titleEn: "END-TO-END SERVICES",
        headlineZh: "端到端无缝协同，优化供应链价值",
        headlineEn: "Seamless End-to-End Synergy, Optimizing Supply Chain Value",
        bodyZh:
          "依托一体化服务矩阵，我们从起运地到最终目的地统筹资源，提供全程货物可视与多节点协同，交付高性价比的定制供应链方案——简化跨境贸易，并践行核心承诺：“服务提升品质，专业造就价值。”",
        bodyEn:
          'Leveraging our integrated service matrix, we align resources from origin to final destination. We provide complete cargo visibility and multi-node coordination to deliver cost-effective, custom supply chain solutions—simplifying cross-border trade while upholding our core promise: "Service Drives Quality, Expertise Delivers Value."',
      },
    ],
  },
  services: {
    title: "SERVICES",
    subtitle:
      "Comprehensive logistics covering Breakbulk, Ro-Ro, Bulk Chartering, OOG Containers, Air Freight, and Global Supply Chain—providing reliable and flexible one-stop solutions for cross-border trade.",
    blocks: [
      {
        id: "break-bulk",
        title: "Breakbulk Shipping",
        body: "Specializing in ocean breakbulk transport for unpacked and irregular cargo—including steel products, ton bags, steel structures, construction vehicles, and heavy machinery. Designed for non-standard project cargo, our core trade lanes focus on South America and Africa.",
        highlights: [
          "Steel products, big bags, steel structures, heavy lifts, and unpackaged breakbulk cargo",
          "Custom-fit for unpacked, irregular, and out-of-gauge (OOG) non-standard cargo",
          "Core trade routes: South America and Africa",
          "Tailored stowage, lashing, securing, and port handling solutions",
        ],
        images: [
          "/images/services/detail-break-bulk-1.jpg",
          "/images/services/detail-break-bulk-2.png",
        ],
      },
      {
        id: "roro",
        title: "Ro-Ro Shipping",
        body: "We provide specialized Roll-on/Roll-off (Ro-Ro) shipping services for drivable cargo, including commercial vehicles, heavy machinery, and tracked equipment. Leveraging established Ro-Ro routes and operational expertise, we ensure efficient loading and safe transit, balancing schedule stability with cargo security.",
        highlights: [
          "Commercial vehicles, heavy construction machinery, and tracked equipment",
          "Mature Ro-Ro route networks and professional port operations teams",
          "Efficient loading/discharging with secure end-to-end transport",
          "Reliable transit times and high cargo safety for cross-border fleet dispatch",
        ],
        images: [
          "/images/services/detail-roro-1.jpg",
          "/images/services/detail-roro-2.jpg",
        ],
      },
      {
        id: "bulk-chartering",
        title: "Bulk Chartering",
        body: "Backed by our owned fleet and premier shipowner networks, we offer flexible full-charter and voyage-charter solutions for dry bulk commodities such as ores, building materials, and grains. By aligning cargo volume, vessel schedules, and voyages, we help clients optimize freight costs and ensure contract fulfillment.",
        highlights: [
          "Dual assurance: Owned fleet capacity + Tier-1 shipowner partnerships",
          "Customized full-charter (TC) and voyage-charter (VC) solutions",
          "Tailored for dry bulk commodities including minerals, construction materials, and grains",
          "Flexible volume and voyage matching for maximum cost control",
        ],
        images: [
          "/images/services/detail-bulk-chartering-1.jpg",
          "/images/services/detail-bulk-chartering-2.jpg",
        ],
      },
      {
        id: "oog",
        title: "OOG & Special Containers",
        body: "We specialize in handling out-of-gauge (OOG) containerized cargo—covering over-width, over-height, over-length, and heavy-lift shipments. Our end-to-end services include lashing/securing, drayage connection, route planning, and customs support, solving complex ocean freight challenges for non-standard cargo.",
        highlights: [
          "Over-width / Over-height / Over-length / Heavy-lift OOG containerized cargo",
          "Professional lashing, securing, and transport scheme design",
          "Integrated drayage, inland route planning, and customs clearance support",
          "One-stop solution for complex non-standard maritime logistics",
        ],
        images: [
          "/images/services/detail-oog-1-v2.jpg",
          "/images/services/detail-oog-2.jpg",
        ],
      },
      {
        id: "air-freight",
        title: "Air Freight",
        body: "We offer dedicated US air freight lines and comprehensive global air freight forwarding, covering both general and special cargo. By partnering with leading airlines and securing stable channel capacity, we guarantee swift transit times and controllable operations for urgent cross-border shipments.",
        highlights: [
          "Dedicated US air routes & global air freight forwarding",
          "Complete coverage for general cargo and special commodities",
          "Direct access to tier-1 airlines with stable space allocations",
          "Fast transit times tailored for urgent cross-border delivery needs",
        ],
        images: [
          "/images/services/detail-air-freight-2.jpg",
          "/images/services/detail-air-freight-1.jpg",
        ],
      },
      {
        id: "supply-chain",
        title: "Global Supply Chain Solutions",
        body: "Integrating ocean, air, warehousing, customs clearance, trucking, and last-mile delivery, we deliver one-stop, customized international supply chain solutions. With full end-to-end visibility and multi-node synergy, we help clients reduce total logistics costs, improve operational efficiency, and simplify cross-border trade.",
        highlights: [
          "Integrated Ocean / Air / Warehousing / Customs / Drayage / Delivery solutions",
          "End-to-end pipeline visibility and multi-node operational synergy",
          "Industry-tailored supply chain architectures based on cargo specifications",
          "Cost reduction, efficiency enhancement, and simplified cross-border workflows",
        ],
        images: [
          "/images/services/detail-supply-chain-2.jpg",
          "/images/services/detail-supply-chain-1.jpg",
        ],
      },
    ],
  },
  fleet: {
    title: "OUR FLEET",
    subtitle:
      "IRIS currently owns and operates 2 dry bulk vessels, with ongoing plans to expand fleet capacity.",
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
  schedule: {
    title: "SAILING SCHEDULE",
    subtitle:
      "Latest Far East sailings to WCSA, ECSA, Africa, and the Caribbean. Space availability is subject to final booking confirmation.",
    note: '*Note: "TBN" indicates Vessel To Be Named; Laycan represents estimated loading windows, subject to change based on market conditions and port rotations.',
    columns: {
      area: "Area",
      vessel: "Vessel",
      laycan: "Laycan",
      lp: "L/P",
      dp: "D/P",
    },
    viewCta: "View schedule",
  },
  contact: {
    title: "CONTACT US",
    subtitle:
      "Get in touch for freight inquiries, vessel capacity, and tailored project cargo solutions.",
    addressLabel: "Head Office",
    address:
      "Room 1409, Building 5A, Longguang Jiuzuan Business Center, Longhua District, Shenzhen, Guangdong 518131",
    phoneLabel: "Phone",
    phone: "86-755-23761863",
    emailLabel: "Email",
    email: "mkt@irisshipping.cn",
    wechatLabel: "WeChat",
    wechat: "Scan to add",
    form: {
      title: "Leave A Message",
      fields: {
        name: "Name",
        company: "Company",
        email: "Email",
        phone: "Phone",
        serviceType: "Service type",
        message: "Message",
        captcha: "Verification",
      },
      placeholders: {
        name: "",
        company: "",
        email: "name@company.com",
        phone: "Mobile number",
        message: "Cargo, routing, schedule or project requirements…",
        captcha: "Enter the code shown",
      },
      phonePrefix: "+86",
      serviceTypes: [
        { value: "", label: "Select a service" },
        { value: "break-bulk", label: "Break bulk" },
        { value: "roro", label: "Ro-Ro" },
        { value: "bulk-chartering", label: "Bulk chartering" },
        { value: "oog", label: "OOG / special containers" },
        { value: "air-freight", label: "Air freight" },
        { value: "supply-chain", label: "Supply chain" },
        { value: "other", label: "Other enquiry" },
      ],
      submit: "Send message",
      submitting: "Sending…",
      submitError: "Could not send your message. Please email mkt@irisshipping.cn or try again.",
      successTitle: "Message received",
      successBody:
        "Thank you for contacting IRIS Shipping — we will reply within 24 hours.",
      emailInvalid: "Please enter a valid email address",
      captchaInvalid: "Incorrect verification code. Please try again.",
      captchaRefresh: "Refresh",
      required: "Required",
    },
    info: {
      title: "Contact & Credentials",
      wechatScanHint: "Scan to add WeChat support",
      wechatQrAlt: "WeChat QR code",
      badges: [
        {
          title: "NVOCC",
          description: "Ministry-approved non-vessel operating carrier",
        },
        {
          title: "10+ years",
          description: "Breakbulk & project cargo expertise",
        },
      ],
      responsePromise: "Response within 24h",
    },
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
      pol: "e.g. Shenzhen, Shanghai",
      pod: "e.g. Callao, Santos",
      remarks: "e.g., OOG dimensions, lifting points, DG class…",
      phone: "Mobile number",
      captcha: "Enter the code shown",
    },
    portHint:
      "Type a port name in Chinese or English, or pick from the regional suggestions below.",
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
    submitError: "Could not send your request. Please email mkt@irisshipping.cn or try again.",
    successTitle: "Thank you!",
    successBody:
      "Our Iris Project Logistics team will contact you within 2-4 hours.",
    reset: "Submit another request",
  },
  faq: faqEn,
  cases: casesEn,
  footer: {
    rights: "© 2026 IRIS SHIPPING. All rights reserved.",
    quickLinks: "Quick Links",
    links: [
      { href: "", label: "Home" },
      { href: "about", label: "About" },
      { href: "services", label: "Services" },
      { href: "fleet", label: "Fleet" },
      { href: "schedule", label: "Schedule" },
      { href: "cases", label: "Case Studies" },
      { href: "contact", label: "Contact" },
    ],
  },
};
