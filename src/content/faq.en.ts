import type { FaqSection } from "./types";

export const faqEn: FaqSection = {
  title: "FAQ",
  subtitle:
    "Practical answers on breakbulk shipping, booking and our core trade lanes.",
  homeTitle: "FAQ",
  homeCta: "View all FAQs",
  homeIds: ["q01", "q02", "q03", "q04", "q05"],
  items: [
    {
      id: "q01",
      q: "Which international trade routes are currently covered by IRIS Project Logistics?",
      a: "We specialize in breakbulk and OOG (Out of Gauge) project logistics. Our core advantages include breakbulk shipping routes to the Four West Coast South America countries, West Africa, and South Africa. Additionally, we provide high-quality special container services (Open Top, Flat Rack, etc.) originating from Shenzhen to European and Mediterranean ports.",
    },
    {
      id: "q02",
      q: "How are breakbulk freight rates calculated, and what hidden costs should we watch out for?",
      a: "Breakbulk freight is charged per Revenue Ton (W/M)—calculated based on whichever is greater between actual volume (CBM) or weight (MT), rather than total package dimensions alone. To prevent hidden fees, our quotes clearly define Free In/Out and Liner Terms (such as FLT, FIO), specifying the exact division of responsibilities for loading, discharge, and lashing/securing. We also provide a fully transparent fee breakdown covering local port surcharges and terminal handling fees.",
    },
    {
      id: "q03",
      q: "Since breakbulk vessels don't follow fixed liner schedules, how do you ensure our cargo ships on time?",
      a: "Breakbulk shipping is governed by a Laycan (Laying Days and Cancelling Date) window, typically spanning around 10 days. Leveraging strong shipowner relations, IRIS locks in your space and manages every step—from port delivery schedules to tallying and cargo loading supervision. As long as your cargo dimensions are accurate and arrive at the port on schedule, we guarantee a smooth loading process.",
    },
    {
      id: "q04",
      q: "What happens if our cargo fails to arrive at the port on time after booking?",
      a: "Breakbulk space is extremely limited. Canceling a booking after the contract is signed usually results in Deadfreight, which can equal the full ocean freight amount. Therefore, IRIS strongly advises clients to double-check cargo readiness, customs clearance status, and dispatch schedules prior to booking to ensure seamless execution.",
    },
    {
      id: "q05",
      q: "Why are loading ports for South America Westbound routes usually located in North China?",
      a: "North and Northeast China boast a strong industrial manufacturing base, providing robust cargo support for South American routes. Ports in this region serve as convenient gateways for exporting steel, heavy equipment, commercial vehicles, steel structures, auto parts, and industrial chemicals from the Beijing-Tianjin-Hebei and Northeast hinterlands. This cargo aggregation gives North China ports a distinct advantage in vessel allocation and schedule stability.",
    },
  ],
};
