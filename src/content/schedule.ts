/** Shared sailing schedule rows (port names match operational English usage). */

export type ScheduleRow = {
  vessel: string;
  laycan: string;
  lp: string;
  dp: string[];
};

export type ScheduleArea = {
  id: string;
  area: string;
  labelZh: string;
  labelEn: string;
  rows: ScheduleRow[];
};

export const scheduleAreas: ScheduleArea[] = [
  {
    id: "wcsa",
    area: "FE-WCSA",
    labelZh: "远东 → 南美西岸",
    labelEn: "Far East → West Coast South America",
    rows: [
      {
        vessel: "MV N. I.",
        laycan: "8.1-15",
        lp: "Xingang",
        dp: ["Mazatlan", "Acajutla"],
      },
      {
        vessel: "MV O. B.",
        laycan: "8.1-15",
        lp: "Xingang",
        dp: ["Lazaro Cardenas"],
      },
      {
        vessel: "MV B. I.",
        laycan: "8.1-15",
        lp: "Xingang",
        dp: ["Buenaventura", "Guayaquil", "Pisco"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.1-15",
        lp: "Xingang",
        dp: ["Callao", "Matarani"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.15-30",
        lp: "Bayuquan",
        dp: ["Quetzal"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.15-30",
        lp: "Xingang",
        dp: ["Iquique", "Antofagasta"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.15-30",
        lp: "Xingang",
        dp: ["Callao", "Chancay"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.25-9.10",
        lp: "Zhangjiagang",
        dp: ["Callao"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "9.1-15",
        lp: "Xingang",
        dp: ["Callao", "Matarani"],
      },
    ],
  },
  {
    id: "ecsa",
    area: "FE-ECSA",
    labelZh: "远东 → 南美东岸",
    labelEn: "Far East → East Coast South America",
    rows: [
      {
        vessel: "MV IRIS TBN",
        laycan: "8.15-30",
        lp: "Zhangjiagang",
        dp: ["Vitoria", "Sepetiba"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.15-30",
        lp: "Zhangjiagang",
        dp: ["Zarate", "Montevideo", "SFDS"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.25-9.10",
        lp: "Phu My",
        dp: ["Pecem", "Salvador"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "9.1-15",
        lp: "Zhangjiagang",
        dp: ["Vitoria", "Sepetiba"],
      },
    ],
  },
  {
    id: "africa",
    area: "FE-AFRICA",
    labelZh: "远东 → 非洲",
    labelEn: "Far East → Africa",
    rows: [
      {
        vessel: "MV E. G.",
        laycan: "PPT",
        lp: "Xingang L10",
        dp: ["Pointe Noire"],
      },
      {
        vessel: "MV T. A.",
        laycan: "8.1-10",
        lp: "Xingang L10",
        dp: ["Durban"],
      },
      {
        vessel: "MV T. E.",
        laycan: "8.1-10",
        lp: "Xingang L10",
        dp: ["Luanda", "Gentil"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.1-15",
        lp: "Xingang L10",
        dp: ["Harcourt", "Warri"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.15-30",
        lp: "Xingang L10 / Changshu",
        dp: ["Cotonou", "Tema"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.15-30",
        lp: "Xingang L10",
        dp: ["Conakry"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.25-9.10",
        lp: "Xingang L10",
        dp: ["Nacala", "Walvis Bay"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "9.1-15",
        lp: "Xingang L10",
        dp: ["Freetown"],
      },
    ],
  },
  {
    id: "carib",
    area: "FE-CARIB",
    labelZh: "远东 → 加勒比",
    labelEn: "Far East → Caribbean",
    rows: [
      {
        vessel: "MV IRIS TBN",
        laycan: "8.1-10",
        lp: "Xingang",
        dp: ["Cabello"],
      },
      {
        vessel: "MV IRIS TBN",
        laycan: "8.25-9.10",
        lp: "Yantai",
        dp: ["Georgetown", "Paramaribo"],
      },
    ],
  },
];
