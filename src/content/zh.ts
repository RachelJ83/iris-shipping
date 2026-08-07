import type { Dictionary } from "./types";
import { faqZh } from "./faq.zh";

export const zh: Dictionary = {
  meta: {
    title: "艾瑞斯航运 | IRIS SHIPPING",
    description:
      "艾瑞斯航运成立于2015年，专注中国至中南美、加勒比、非洲、东南亚等航线的散杂船运输与项目物流。",
  },
  brand: {
    nameZh: "艾瑞斯航运",
    nameEn: "IRIS SHIPPING",
    slogan: "服务提升品质，专业造就价值",
  },
  nav: [
    { href: "", label: "首页" },
    { href: "about", label: "关于我们" },
    { href: "services", label: "业务服务" },
    { href: "fleet", label: "自有船队" },
    { href: "faq", label: "常见问题" },
    { href: "contact", label: "联系我们" },
  ],
  topbar: {
    phone: "电话待补充",
    email: "邮箱待补充",
    location: "深圳龙华 · 龙光玖钻 5A-1409",
  },
  cta: {
    primary: "咨询运力",
    secondary: "了解更多",
    contact: "立即联系",
    quote: "获取报价",
  },
  home: {
    heroEyebrow: "服务提升品质，专业造就价值",
    heroTitle: "提供高品质的国际货运与散杂船服务",
    heroSubtitle:
      "成立于2015年，专注中国至中南美、加勒比、非洲、东南亚等航线的散杂船运输，以及项目物流与散货租船。",
    heroSlides: [
      {
        src: "/images/hero1-v2.png",
        alt: "黄昏晚霞货轮",
        title: "千钧易举，一路坦途",
        subtitle:
          "您值得信赖的全球重件设备、大件散货与高难度工程项目海运合作伙伴。",
        tags: ["极限承载能力", "100% 货物安全保障", "定制化重件吊装方案"],
      },
      {
        src: "/images/hero2-v2.png",
        alt: "货轮船首俯瞰",
        title: "承重托付，远航无忧",
        subtitle:
          "以专业船队能力、精准船期与无缝执行力，高效连接全球各大核心港口。",
        tags: ["全球航线网络", "精准船舶调度", "端到端港口履约"],
      },
      {
        src: "/images/hero3-v4.jpg",
        alt: "货轮与飞机投影·海空联运",
        title: "连接世界，共筑未来",
        subtitle:
          "融合海运散货、航空急件与重件工程物流，构建无缝衔接的全球端到端服务网络。",
        tags: ["海空多式联运", "全球门到门履约", "定制化工程物流"],
      },
    ],
    servicesTitle: "全球物流服务",
    servicesSubtitle: "散杂船、滚装船、散货租船、特种柜、空运与国际供应链一站式服务。",
    servicesCta: "查看全部业务",
    serviceCards: [
      {
        title: "散杂船",
        lines: ["散杂船"],
        image: "/images/services/service-break-bulk.jpg",
        href: "services#break-bulk",
      },
      {
        title: "滚装船",
        lines: ["滚装船"],
        image: "/images/services/service-roro.jpg",
        href: "services#roro",
      },
      {
        title: "散货租船",
        lines: ["散货租船"],
        image: "/images/services/service-bulk-chartering.jpg",
        href: "services#bulk-chartering",
      },
      {
        title: "特种柜",
        lines: ["特种柜"],
        image: "/images/services/service-oog.jpg",
        href: "services#oog",
      },
      {
        title: "空运",
        lines: ["空运"],
        image: "/images/services/service-air-freight.jpg",
        href: "services#air-freight",
      },
      {
        title: "国际供应链",
        lines: ["国际供应链"],
        image: "/images/services/service-supply-chain.jpg",
        href: "services#supply-chain",
      },
    ],
    aboutTitle: "关于艾瑞斯航运",
    aboutBody:
      "艾瑞斯航运成立于 2015 年。十余年来，我们深耕全球海运、大件散货与海空多式联运，以高度精准与绝对可靠的履约能力，为全球客户提供定制化、端到端的综合物流解决方案。",
    aboutCta: "了解更多",
    routesTitle: "核心航线",
    routes: [
      "中国 → 南美西（核心优势航线）",
      "中国 → 西非散杂船",
      "南方 → 东南亚航次租船",
      "深圳 OOG 特种柜 · 欧地航线",
    ],
    fleetPreviewTitle: "自有船队",
    fleetPreviewBody:
      "目前自有船舶 2 艘：Supramax 53,378 DWT 与 Kamsarmax 82,612 DWT，并将持续扩大船队规模。",
    partnersTitle: "合作伙伴",
    emergingTitle: "新兴板块",
    emergingBody:
      "国际散货租船运输是我们近年重点发展的业务板块，已在中国至东南亚、东南亚至中国/中东等航线稳定开展业务。",
    opportunityTitle: "为您的业务发展开启无限可能",
    opportunityBody:
      "与艾瑞斯同行，您的业务将获得更快拓展全球市场的额外机遇。观看下方视频，进一步了解我们的合作与服务能力。",
    stats: [
      { value: 10, suffix: "+", label: "专业经验" },
      { value: 30, suffix: "mln+", label: "货运吨位" },
      { value: 200, suffix: "+", label: "全球合作伙伴" },
    ],
  },
  about: {
    title: "关于我们",
    intro: "通达远洋，承载全球大宗与重型物流使命",
    heroImage: "",
    stats: [
      { value: "10+", label: "年行业经验" },
      { value: "135,000+", label: "DWT 运力规模" },
      { value: "NVOCC", label: "交通部核准资质" },
      { value: "4", label: "核心贸易航线" },
    ],
    cargoTypes: [
      { id: "machinery", label: "工程机械" },
      { id: "project", label: "项目大件" },
      { id: "steel", label: "钢材产品" },
      { id: "nev", label: "新能源汽车" },
    ],
    fleetVessels: [
      { dwt: "53,378 DWT", name: "Supramax" },
      { dwt: "82,612 DWT", name: "Kamsarmax" },
    ],
    supplyLinks: [
      { id: "ocean", label: "海运" },
      { id: "air", label: "空运" },
      { id: "warehouse", label: "仓储" },
      { id: "customs", label: "报关" },
      { id: "truck", label: "陆运" },
      { id: "lastmile", label: "末端配送" },
    ],
    sections: [
      {
        index: "01",
        titleZh: "品牌概述",
        titleEn: "OUR STORY",
        headlineZh: "立足全球，打造一站式综合航运",
        headlineEn:
          "Empowering Global Logistics with Comprehensive Maritime & Supply Chain Solutions",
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
        headlineEn: "Dominating Strategic Routes with Specialized Cargo Expertise",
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
        headlineEn:
          "Asset-Backed Stability & Dynamic Global Chartering Operations",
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
        headlineEn: "End-to-End Synergy for Cost-Efficient Global Trade",
        bodyZh:
          "依托多元化的业务矩阵，我们全面整合全链条资源。从货物起运到最终交付，实现全程可视与多节点协同，为不同行业客户定制最具性价比的供应链方案，简化跨境贸易流程，真正践行“服务提升品质，专业造就价值”。",
        bodyEn:
          'Integrating multimodal resources into one matrix, we craft end-to-end customized supply chain solutions. From origin to destination, we ensure complete visibility and cross-node synergy, optimizing costs and simplifying cross-border trade under our core commitment: "Service Improves Quality, Professional Creates Value."',
      },
    ],
  },
  services: {
    title: "业务服务",
    subtitle:
      "覆盖散杂船、滚装船、散货租船、特种柜、空运与国际供应链，为跨境贸易提供可靠、灵活的一站式物流方案。",
    blocks: [
      {
        id: "break-bulk",
        title: "散杂船",
        body: "艾瑞斯专注无包装、不规则及非标大件货物的远洋散杂运输。无论是钢材、吨袋货物、钢结构，还是重大件与裸装杂货，我们都能根据货物特性匹配船型与装载方案，保障跨境运输安全、可控、可追溯。核心航线重点覆盖南美与非洲区域，并以高度适配的操作能力服务各类非标项目需求。",
        highlights: [
          "钢材、吨袋、钢结构、重大件及裸装杂货",
          "适配无包装、不规则与超限非标货物",
          "重点航线：南美、非洲",
          "定制装载、绑扎与港口操作方案",
        ],
        images: [
          "/images/services/detail-break-bulk-1.jpg",
          "/images/services/detail-break-bulk-2.jpg",
        ],
      },
      {
        id: "roro",
        title: "滚装船",
        body: "我们提供面向车辆、工程机械、履带式设备等可自行滚动装卸货物的滚装运输服务。依托成熟滚装航线与操作经验，实现高效装卸与全程稳妥运输，兼顾时效稳定性与货物安全性，适合整车与工程装备的跨境调拨。",
        highlights: [
          "车辆、工程机械、履带式设备等滚装货类",
          "成熟滚装航线资源与专业操作团队",
          "高效装卸，全程稳妥运输",
          "时效稳定、安全性高",
        ],
        images: [
          "/images/services/detail-roro-1.jpg",
          "/images/services/detail-roro-2.jpg",
        ],
      },
      {
        id: "bulk-chartering",
        title: "散货租船",
        body: "依托自有船舶与优质船东资源，我们为客户提供灵活的整船租赁与航次租船服务，覆盖矿石、建材、粮食等干散货运输场景。通过精准匹配货量、船期与航程，帮助客户更高效地控制物流成本，提升履约确定性。",
        highlights: [
          "自有运力 + 优质船东资源双重保障",
          "定制化整船 / 航次租船方案",
          "适配矿石、建材、粮食等大宗干散货",
          "货量与航程灵活匹配，助力成本控制",
        ],
        images: [
          "/images/services/detail-bulk-chartering-1.jpg",
          "/images/services/detail-bulk-chartering-2.jpg",
        ],
      },
      {
        id: "oog",
        title: "特种柜",
        body: "我们专业操作超宽、超高、超长、超重等超限特种集装箱货物运输，覆盖加固绑扎、陆运衔接、路线规划与清关配套等全流程服务，帮助客户解决各类特种非标货物在海运环节的复杂难题。",
        highlights: [
          "超宽 / 超高 / 超长 / 超重特种柜货物",
          "专业加固绑扎与运输方案设计",
          "陆运衔接、路线规划与清关配套",
          "一站式解决特种非标货海运难题",
        ],
        images: [
          "/images/services/detail-oog-1-v2.jpg",
          "/images/services/detail-oog-2.jpg",
        ],
      },
      {
        id: "air-freight",
        title: "空运",
        body: "我们提供美国专线及一站式国际空运服务，覆盖普货与特种货品的跨境空运代理。通过对接主流航空公司与稳定渠道资源，保障时效快捷、操作可控，满足紧急跨境物流与高时效交付需求。",
        highlights: [
          "美国专线及国际空运代理",
          "覆盖普货与特种货品",
          "对接主流航司，渠道稳定",
          "时效快捷，适配紧急跨境需求",
        ],
        images: [
          "/images/services/detail-air-freight-2.jpg",
          "/images/services/detail-air-freight-1.jpg",
        ],
      },
      {
        id: "supply-chain",
        title: "国际供应链",
        body: "我们整合海运、空运、仓储、报关、陆运与末端配送等全链条资源，打造一站式定制化国际供应链解决方案。从起运到交付实现全流程可视与协同管控，帮助客户降低综合成本、提升效率，并简化跨境贸易操作流程。",
        highlights: [
          "海运 / 空运 / 仓储 / 报关 / 陆运 / 配送一体化",
          "端到端全流程管控与节点协同",
          "按行业与货型定制供应链方案",
          "降本增效，简化跨境贸易流程",
        ],
        images: [
          "/images/services/detail-supply-chain-2.jpg",
          "/images/services/detail-supply-chain-1.jpg",
        ],
      },
    ],
  },
  fleet: {
    title: "自有船队",
    subtitle: "目前艾瑞斯自有船 2 艘，未来会继续扩大船队规模。",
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
    title: "联系我们",
    subtitle: "欢迎垂询航线、运力与项目运输方案。",
    addressLabel: "地址",
    address:
      "广东省深圳市龙华区龙光玖钻商务中心 5A-1409 室 518131",
    partnersLabel: "合作伙伴",
    partners: ["PACIFIC BASIN", "COSCO", "TOPSHEEN"],
  },
  quote: {
    title: "获取报价",
    subtitle: "填写货物与航线信息，我们的团队将尽快与您联系。",
    sections: {
      contact: "联系信息",
      cargo: "货物与航线",
      schedule: "时间与备注",
    },
    fields: {
      company: "公司名称",
      pic: "联系人",
      phone: "联系电话",
      email: "电子邮箱",
      cargo: "货物名称",
      quantity: "货物数量",
      weight: "总重 (吨)",
      volume: "总体积 (CBM)",
      pol: "起运港",
      pod: "目的港",
      ldTerm: "装卸条款",
      readyDate: "预计货好时间",
      remarks: "特殊要求 / 备注",
      attachments: "附件上传",
      captcha: "验证码",
    },
    placeholders: {
      cargo: "例如：变压器、锅炉",
      quantity: "件数或台数",
      weight: "例如：125.5",
      volume: "例如：350.0",
      port: "城市或港口",
      remarks: "例如：超限尺寸、吊装要求、危险品等",
      phone: "手机号码",
      captcha: "请输入右侧验证码",
    },
    ldOptions: [
      { value: "FILO", label: "FILO（船方负责卸货）" },
      { value: "LIFO", label: "LIFO（船方负责装货）" },
      { value: "FIO", label: "FIO（装卸均由货方负责）" },
      { value: "FLT", label: "FLT（全班轮条款，船方负责装卸）" },
      { value: "Other", label: "其他（请在备注说明）" },
    ],
    attachmentsHint: "建议上传装箱单、货物照片或技术图纸，便于更准确报价。",
    attachmentsTypes: "支持 PDF / JPG / PNG / DOC，单文件不超过 10MB",
    attachmentsButton: "📎 上传附件",
    attachmentsRemove: "移除",
    emailInvalid: "邮箱格式无效，请使用如 name@company.com 的地址",
    phonePrefix: "+86",
    captchaInvalid: "验证码不正确，请重试",
    captchaRefresh: "换一张",
    privacy:
      "隐私声明：您提交的信息仅用于本次物流报价，我们将严格保密。",
    required: "必填",
    optional: "选填",
    submit: "获取报价",
    submitting: "提交中…",
    successTitle: "感谢询价！",
    successBody:
      "艾瑞斯工程物流团队将在 2-4 小时内与您联系。",
    reset: "再次填写",
  },
  faq: faqZh,
  footer: {
    rights: "© 艾瑞斯航运 IRIS SHIPPING. All rights reserved.",
    quickLinks: "快速链接",
  },
};
