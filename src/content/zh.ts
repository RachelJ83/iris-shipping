import type { Dictionary } from "./types";
import { casesZh } from "./cases.zh";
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
    { href: "fleet", label: "船舶投资" },
    { href: "schedule", label: "船期" },
    { href: "contact", label: "联系我们" },
  ],
  topbar: {
    phone: "86-755-23761863",
    email: "mkt@irisshipping.cn",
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
        tags: ["举重若轻", "服务至上", "专业方案"],
        // Mobile portrait crop: shift focus so the whale sits more to the left
        objectPosition: "68% 48%",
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
          "从海运散杂，重大件运输至航空急件，构建无缝衔接的立体的全球服务体系。",
        tags: ["海空多式联运", "全球门到门履约", "定制化工程物流"],
      },
    ],
    servicesTitle: "全球物流服务",
    servicesSubtitle: "散杂船、滚装船、散货租船、特种柜、空运与国际供应链一站式服务。",
    servicesCta: "查看全部业务",
    serviceCards: [
      {
        title: "散杂船运输",
        lines: ["散杂船运输"],
        image: "/images/services/service-break-bulk.jpg",
        href: "services#break-bulk",
      },
      {
        title: "滚装运输",
        lines: ["滚装运输"],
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
        title: "OOG 特种柜",
        lines: ["OOG 特种柜"],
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
        title: "全球供应链",
        lines: ["全球供应链"],
        image: "/images/services/service-supply-chain.jpg",
        href: "services#supply-chain",
      },
    ],
    aboutTitle: "关于艾瑞斯航运",
    aboutBody:
      "艾瑞斯航运成立于2015年，专注于全球散杂滚装货物运输，企业发展至今，通过不断地开拓、砥砺前行，已茁壮成长为中南美、加勒比以及非洲航线领先的货运代理企业。",
    aboutCta: "了解更多",
    routesTitle: "核心航线",
    routes: [
      "中国 → 南美西（核心优势航线）",
      "中国 → 西非散杂船",
      "南方 → 东南亚航次租船",
      "深圳 OOG 特种柜 · 欧地航线",
    ],
    coreRoutes: [
      {
        id: "wcsa",
        origin: "中国",
        destination: "南美西岸",
        summary: "核心优势航线，覆盖钢材、吨袋、设备与项目大件散杂运输。",
        tags: ["钢材", "吨袋", "项目大件", "工程机械"],
        from: { x: 74.2, y: 27.0 },
        to: { x: 28.5, y: 38.5 },
      },
      {
        id: "waf",
        origin: "中国",
        destination: "西非",
        summary: "散杂船服务车辆、工程设备与干散货出运西非主要港口。",
        tags: ["车辆", "工程机械", "散杂货"],
        from: { x: 74.2, y: 27.0 },
        to: { x: 46, y: 35 },
      },
      {
        id: "sea",
        origin: "华南",
        destination: "东南亚",
        summary: "航次租船灵活匹配货量与船期，与项目需求。",
        tags: ["航次租船", "干散货"],
        from: { x: 74.2, y: 27.0 },
        to: { x: 76.5, y: 37 },
      },
      {
        id: "eu-med",
        origin: "深圳",
        destination: "欧地航线",
        summary: "OOG特种柜，欧地方向价格优势明显，同时提供加固和陆运服务。",
        tags: ["OOG", "特种柜"],
        from: { x: 74.2, y: 27.0 },
        to: { x: 53, y: 23 },
      },
    ],
    viewScheduleCta: "查看船期",
    fleetPreviewTitle: "船舶投资",
    fleetPreviewBody:
      "目前自有船舶 2 艘：MV. CBL SPRING（53,378 DWT）与 MV. CBL SUMMER（82,612 DWT），并将持续扩大船队规模。",
    partnersTitle: "合作伙伴",
    emergingTitle: "新兴板块",
    emergingBody:
      "国际散货租船运输是我们近年重点发展的业务板块，已在中国至东南亚、东南亚至中国/中东等航线稳定开展业务。",
    opportunityTitle: "丰富和专业的物流解决方案，助力您的全球拓展",
    opportunityBody:
      "高效通达全球，筑牢跨境贸易物流通路。凭借自持运力与丰富实操经验，我们致力于为您的全球业务拓展保驾护航。",
    stats: [
      { value: 10, suffix: "+", label: "专业经验" },
      { value: 150, suffix: "万+ W/M", label: "年度货量" },
      { value: 200, suffix: "+", label: "全球合作伙伴" },
    ],
  },
  about: {
    title: "关于我们",
    intro: "通达远洋，承载全球大宗与重型物流使命",
    heroSlides: [
      "/images/about-main1-v2.jpg",
      "/images/about-main2.jpg",
      "/images/about-main3.jpg",
    ],
    stats: [
      { value: "10+", label: "年行业经验" },
      { value: "135,000+", label: "DWT 运力规模" },
      { value: "NVOCC", label: "交通部核准资质" },
      { value: "4+", label: "核心贸易航线" },
    ],
    cargoTypes: [
      { id: "steel", label: "钢材产品", image: "/images/about-steel-v2.jpg" },
      { id: "machinery", label: "工程机械", image: "/images/about-machine-v2.jpg" },
      { id: "commercial-vehicle", label: "商用车辆", image: "/images/about-vehicle.jpg" },
      { id: "project", label: "项目大件", image: "/images/about-large.jpg" },
    ],
    fleetVessels: [
      { dwt: "53,378 DWT", name: "MV. CBL SPRING", shipClass: "Supramax" },
      { dwt: "82,612 DWT", name: "MV. CBL SUMMER", shipClass: "Kamsarmax" },
    ],
    supplyLinks: [
      { id: "ocean", label: "海运", image: "/images/about-sea.jpg" },
      { id: "air", label: "空运", image: "/images/about-air.jpg" },
      { id: "warehouse", label: "仓储", image: "/images/about-warehouse.jpg" },
      { id: "customs", label: "报关", image: "/images/about-custom.jpg" },
      { id: "truck", label: "陆运", image: "/images/about-road.jpg" },
      { id: "lastmile", label: "末端配送", image: "/images/about-dispatch.jpg" },
    ],
    sections: [
      {
        index: "01",
        titleZh: "品牌概述",
        titleEn: "BRAND OVERVIEW",
        headlineZh: "全球视野，通达四海",
        headlineEn: "Global Vision, Shipping Excellence",
        bodyZh:
          "艾瑞斯航运深耕海运十余年，已成为领先的综合物流服务商。依托坚实的资产实力与灵活的运力配置，我们提供覆盖散杂货运输、OOG 特种柜、船舶租用及全球供应链管理的端到端解决方案。",
        bodyEn:
          "With over a decade of profound expertise in the maritime industry, IRIS Shipping has established itself as a leading comprehensive logistics service provider. Backed by solid asset strength and flexible fleet allocation, we deliver end-to-end solutions encompassing breakbulk transportation, OOG (Out of Gauge) special containers, vessel chartering, and global supply chain management.",
      },
      {
        index: "02",
        titleZh: "核心优势",
        titleEn: "CORE ADVANTAGES",
        headlineZh: "深耕战略航线，精通特种货物",
        headlineEn: "Specialized Cargo Expertise Across Strategic Trade Routes",
        bodyZh:
          "我们专注中国至南美、加勒比、非洲及东南亚等关键贸易走廊的散杂船运输。多家主流散杂船东的直接订舱代理，同时也提供特种柜（欧地线），滚装和 MAFI 的国际运输服务，可为各类件适配货物提供灵活且具竞争力的运输方案。",
        bodyEn:
          "Specializing in breakbulk shipping along key trade corridors connecting China to South America, the Caribbean, West and Southeast Asia. Direct booking agent for major breakbulk carriers, we also provide special-container services (Europe / Mediterranean), Ro-Ro and MAFI international transport—flexible, competitive options for a wide range of cargo.",
      },
      {
        index: "03",
        titleZh: "船舶投资",
        titleEn: "VESSEL INVESTMENT",
        headlineZh: "顺应市场发展趋势，抢抓行业发展机遇",
        headlineEn: "Embracing Market Trends, Seizing Industry Opportunities",
        bodyZh:
          "立足长远发展规划，艾瑞斯航运在稳固现有核心业务的基础上，积极拓展全新业务板块，持续优化发展布局，逐步完善多元化经营结构。通过各业务板块资源互补、协同赋能，不断提升综合服务能力与市场抗风险能力，培育新的增长动能，构建更加稳健、可持续的发展格局，为客户提供更全面的物流解决方案，推动企业迈向高质量发展新阶段。",
        bodyEn:
          "Capitalizing on market trends and industry opportunities, IRIS Shipping is expanding our core operations into new business sectors. Guided by a long-term vision, we are building a diversified structure that fosters synergy and resource sharing across our operations. This strategic approach enhances our service capabilities and market resilience, creating new growth drivers and a sustainable business framework. Through these efforts, we are delivering more comprehensive logistics solutions to our clients and advancing toward a new stage of high-quality development.",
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
          'Leveraging our integrated service matrix, we align resources from origin to final destination. We provide complete cargo visibility and multi-node coordination to deliver cost-effective, custom supply chain solutions—simplifying cross-border trade while upholding our core promise: "SERVICE IMPROVES QUALITY, PROFESSIONAL CREATES VALUE."',
      },
    ],
  },
  services: {
    title: "业务服务",
    subtitle:
      "覆盖散杂船、滚装船、散货租船、特种柜、空运与国际供应链，助力中国制造，为客户提供灵活、经济、可靠的一站式物流方案。",
    blocks: [
      {
        id: "break-bulk",
        title: "散杂船运输",
        body: "专注远洋散杂运输，覆盖钢材、吨袋、钢结构、工程车辆与重大件。面向非标项目货，核心航线聚焦南美与非洲。",
        highlights: [
          "钢材、吨袋、钢结构、重大件及裸装散杂货",
          "适配不规则与超限尺寸非标货物",
          "核心航线：南美、非洲",
        ],
        images: [
          "/images/services/detail-break-bulk-1.jpg",
          "/images/services/detail-break-bulk-2.png",
        ],
      },
      {
        id: "roro",
        title: "滚装运输",
        body: "依靠成熟滚装航线与操作经验，为可自行类的货物提供专业滚装（Ro-Ro）运输，覆盖商业车辆、重型工程机械与履带式设备。同时为无动力的超长/超重的设备和机械提供MAFI（MAFI TRAILER）运输方案。满足安全高效，保障船期，目的港无重吊船的高价值货物的运输要求。",
        highlights: [
          "商用车辆、重型工程机械与履带式设备，超长/超重设备",
          "船期准确、航程有保证、停靠专用码头，不压港",
          "成熟滚装航线网络与专业港口操作团队",
          "高效装卸，船期稳定",
        ],
        images: [
          "/images/services/detail-roro-1-v2.jpg",
          "/images/services/detail-roro-2-v2.jpg",
        ],
      },
      {
        id: "bulk-chartering",
        title: "散货租船",
        body: "依托对航运市场的熟悉与了解，结合庞大的船东与经纪人网络，在中国往返东南亚、东南亚至中东航线上保持高频服务，为化肥、焦炭、钢坯、菜粕等大宗商品提供可靠运输。",
        highlights: [
          "双重保障：自有运力 + 一线船东合作",
          "定制化期租（TC）与航次租船（VC）方案",
          "适配矿石、建材、粮食等干散货",
          "货量与航次灵活匹配，强化成本控制",
        ],
        images: [
          "/images/services/detail-bulk-chartering-2-v2.jpg",
          "/images/services/detail-bulk-chartering-1-v2.jpg",
        ],
      },
      {
        id: "oog",
        title: "OOG 特种柜",
        body: "超限（OOG）的集装箱货物，覆盖超宽、超高、超长。除了海运，艾瑞斯还能提供包括绑扎加固、拖车衔接、路线规划与清关支持，解决非标货物的复杂难题。",
        highlights: [
          "超宽 / 超高 / 超长 / 重大件 OOG 集装箱货物",
          "专业绑扎加固与运输方案设计",
          "拖车衔接、内陆路线规划与清关配套",
        ],
        images: [
          "/images/services/detail-oog-1-v2.jpg",
          "/images/services/detail-oog-2.jpg",
        ],
      },
      {
        id: "air-freight",
        title: "空运",
        body: "美国空运专线及全球空运代理，覆盖普货与特种货物。通过对接主流航司并锁定稳定舱位，保障紧急跨境货物的快捷时效与可控操作。",
        highlights: [
          "美国空运专线与全球空运代理",
          "覆盖普货与特种货品",
          "直连一线航司，舱位稳定",
          "时效快捷，适配紧急跨境交付",
        ],
        images: [
          "/images/services/detail-air-freight-2.jpg",
          "/images/services/detail-air-freight-1.jpg",
        ],
      },
      {
        id: "supply-chain",
        title: "全球供应链",
        body: "整合海运、空运、仓储、报关、陆运与末端配送，提供一站式定制化国际供应链方案。凭借全程可视与多节点协同，帮助客户降低综合物流成本、提升运营效率，并简化跨境贸易流程。",
        highlights: [
          "海运 / 空运 / 仓储 / 报关 / 拖车 / 配送一体化",
          "端到端全程可视与多节点运营协同",
          "按货型与行业定制供应链架构",
          "降本增效，简化跨境作业流程",
        ],
        images: [
          "/images/services/detail-supply-chain-2.jpg",
          "/images/services/detail-supply-chain-1.jpg",
        ],
      },
    ],
  },
  fleet: {
    title: "船舶投资",
    subtitle:
      "截至目前，艾瑞斯航运投资运营两艘散货船，分别是 MV CBL SPRING (Supramax / 53378DWT) 和 MV CBL SUMMER (Kamsarmax / 82612DWT)。未来，我们将会逐步扩大船队规模，在航运市场中扮演更重要的角色。",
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
    title: "船期表",
    subtitle: "远东至南美西/东岸、非洲与加勒比近期船期一览，实际舱位以询价确认为准。",
    note: "",
    columns: {
      area: "Area",
      vessel: "Vessel",
      laycan: "Laycan",
      lp: "L/P",
      dp: "D/P",
    },
    viewCta: "查看船期",
  },
  contact: {
    title: "联系我们",
    subtitle: "欢迎垂询航线、运力与项目运输方案。",
    addressLabel: "总部地址",
    address:
      "广东省深圳市龙华区龙光玖钻商务中心 5A-1409 室",
    phoneLabel: "官方电话",
    phone: "86-755-23761863",
    emailLabel: "官方邮箱",
    email: "mkt@irisshipping.cn",
    wechatLabel: "",
    wechat: "微信公众号",
    form: {
      title: "在线留言",
      fields: {
        name: "姓名",
        company: "公司名",
        email: "邮箱",
        phone: "电话",
        serviceType: "服务类型",
        message: "需求描述",
        captcha: "验证码",
      },
      placeholders: {
        name: "",
        company: "",
        email: "name@company.com",
        phone: "手机号码",
        message: "请描述货物、航线、船期或项目需求…",
        captcha: "请输入右侧验证码",
      },
      phonePrefix: "+86",
      serviceTypes: [
        { value: "", label: "请选择服务类型" },
        { value: "break-bulk", label: "散杂船" },
        { value: "roro", label: "滚装船" },
        { value: "bulk-chartering", label: "散货租船" },
        { value: "oog", label: "特种柜 / OOG" },
        { value: "air-freight", label: "空运" },
        { value: "supply-chain", label: "国际供应链" },
        { value: "other", label: "其他咨询" },
      ],
      submit: "提交留言",
      submitting: "提交中…",
      submitError: "发送失败，请改发邮件至 mkt@irisshipping.cn，或稍后重试。",
      successTitle: "留言已收到",
      successBody: "感谢联系艾瑞斯航运，我们将在 24 小时内与您回复。",
      emailInvalid: "请输入有效的邮箱地址",
      captchaInvalid: "验证码不正确，请重试",
      captchaRefresh: "换一张",
      required: "必填",
    },
    info: {
      title: "联系信息与资质",
      wechatScanHint: "敬请关注公众号",
      wechatQrAlt: "公众号二维码",
      badges: [
        {
          title: "NVOCC",
          description: "交通部核准无船承运人资质",
        },
        {
          title: "10+ 年经验",
          description: "深耕全球散杂与项目货运输",
        },
      ],
      responsePromise: "24h 内快速响应",
    },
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
      pol: "例如：深圳、上海",
      pod: "例如：Callao、Santos",
      remarks: "例如：超限尺寸、吊装要求、危险品等",
      phone: "手机号码",
      captcha: "请输入右侧验证码",
    },
    portHint: "可输入港口中英文名；也可从下方常用港口分区选择。",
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
    submitError: "发送失败，请改发邮件至 mkt@irisshipping.cn，或稍后重试。",
    successTitle: "感谢询价！",
    successBody:
      "艾瑞斯工程物流团队将在 2-4 小时内与您联系。",
    reset: "再次填写",
  },
  faq: faqZh,
  cases: casesZh,
  footer: {
    rights: "© 2026 艾瑞斯航运 IRIS SHIPPING. All rights reserved.",
    icpBeian: "粤ICP备2026136000号",
    quickLinks: "快速链接",
    links: [
      { href: "", label: "首页" },
      { href: "about", label: "关于我们" },
      { href: "services", label: "业务服务" },
      { href: "fleet", label: "船舶投资" },
      { href: "schedule", label: "船期" },
      { href: "cases", label: "精选案例" },
      { href: "contact", label: "联系我们" },
    ],
  },
};
