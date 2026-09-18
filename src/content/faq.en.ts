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
      a: "IRIS Shipping core advantages include breakbulk shipping routes to the Four West Coast South America countries, West Africa, and South Africa. Additionally, we provide high-quality special container services (Open Top, Flat Rack, etc.) originating from Shenzhen to European and Mediterranean ports.",
    },
    {
      id: "q02",
      q: "How are breakbulk freight rates calculated, and what hidden costs should we watch out for?",
      a: "The freight of breakbulk is calculated on a W/M (Weight or Measure) basis, based on the greater of the actual volume (CBM) or weight (MT). To avoid hidden costs, our quotes clearly specify loading, discharging, and lashing responsibilities under the agreed terms (e.g., FLT, FIO).\n\nPlease note: Ocean freight excludes port miscellaneous charges. Kindly specify if you need port charges at the port of loading included when requesting a quote.",
    },
    {
      id: "q03",
      q: "The sailing schedule of breakbulk is not fixed liner service. How to ensure cargoes ship on time?",
      a: "Breakbulk vessels operate under a Laycan (Laydays and Cancelling), with a typical loading window of approximately 10 days. Through our close partnerships with shipowners, IRIS Shipping secures your cargo space and oversees the entire process, including cargo delivery planning, tallying, and loading supervision. As long as the cargo dimensions are accurate and the cargo arrives at the port on schedule, we can guarantee a smooth loading operation.",
    },
    {
      id: "q04",
      q: "What happens if our cargo fails to arrive at the port on time after booking?",
      a: "Breakbulk space is extremely limited. Canceling a booking after the contract is signed usually results in Deadfreight, which can equal the full ocean freight amount. Therefore, IRIS strongly advises clients to double-check cargo readiness, customs clearance status, and dispatch schedules prior to booking to ensure seamless execution.",
    },
    {
      id: "q05",
      q: "Why are loading ports for South America Westbound routes usually located in North China?",
      a: "A robust manufacturing base in North and Northeast China provides a steady cargo supply for our South America routes. Serving as a convenient gateway for the Beijing-Tianjin-Hebei region and the Northeast hinterland, these ports facilitate the export of steel, heavy equipment, commercial vehicles, steel structures, auto parts, and industrial chemicals. This high cargo concentration gives North China ports a distinct advantage in securing vessel space and maintaining schedule stability.",
    },
  ],
};
