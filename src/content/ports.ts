export type PortGroup = {
  regionZh: string;
  regionEn: string;
  ports: string[];
};

/** Loading ports — China focus, free text still allowed in the form. */
export const polGroups: PortGroup[] = [
  {
    regionZh: "中国主要装港",
    regionEn: "China loading ports",
    ports: [
      "Shenzhen / 深圳",
      "Guangzhou / 广州",
      "Shanghai / 上海",
      "Ningbo / 宁波",
      "Qingdao / 青岛",
      "Tianjin / 天津",
      "Xiamen / 厦门",
      "Dalian / 大连",
      "Nansha / 南沙",
      "Huangpu / 黄埔",
      "Lianyungang / 连云港",
      "Rizhao / 日照",
    ],
  },
  {
    regionZh: "常见中转 / 装柜港",
    regionEn: "Common hub / stuffing ports",
    ports: ["Singapore / 新加坡", "Hong Kong / 香港", "Busan / 釜山"],
  },
];

/** Discharge ports — core IRIS lanes by region. */
export const podGroups: PortGroup[] = [
  {
    regionZh: "南美西岸",
    regionEn: "West Coast South America",
    ports: [
      "Callao / 卡亚俄",
      "Guayaquil / 瓜亚基尔",
      "Buenaventura / 布埃纳文图拉",
      "San Antonio / 圣安东尼奥",
      "Valparaiso / 瓦尔帕莱索",
      "Iquique / 伊基克",
      "Antofagasta / 安托法加斯塔",
    ],
  },
  {
    regionZh: "南美东岸 / 巴西",
    regionEn: "East Coast South America / Brazil",
    ports: [
      "Santos / 桑托斯",
      "Paranagua / 巴拉那瓜",
      "Rio de Janeiro / 里约热内卢",
      "Buenos Aires / 布宜诺斯艾利斯",
      "Montevideo / 蒙得维的亚",
    ],
  },
  {
    regionZh: "加勒比",
    regionEn: "Caribbean",
    ports: [
      "Kingston / 金斯敦",
      "Port of Spain / 西班牙港",
      "Bridgetown / 布里奇顿",
      "Santo Domingo / 圣多明各",
    ],
  },
  {
    regionZh: "西非 / 南非",
    regionEn: "West & South Africa",
    ports: [
      "Lagos / 拉各斯",
      "Tema / 特马",
      "Abidjan / 阿比让",
      "Durban / 德班",
      "Cape Town / 开普敦",
      "Mombasa / 蒙巴萨",
    ],
  },
  {
    regionZh: "东南亚",
    regionEn: "Southeast Asia",
    ports: [
      "Jakarta / 雅加达",
      "Ho Chi Minh / 胡志明",
      "Bangkok / 曼谷",
      "Manila / 马尼拉",
    ],
  },
];
