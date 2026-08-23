import { useState } from "react";
import { CalendarX, ChevronLeft, ChevronRight, KeyRound, Shield, Star } from "lucide-react";
import nearby1 from "@/assets/nearby-1.jpg";
import nearby2 from "@/assets/nearby-2.jpg";
import nearby3 from "@/assets/nearby-3.jpg";
import nearby4 from "@/assets/nearby-4.jpg";
import nearby5 from "@/assets/nearby-5.jpg";

const COLUMNS = [
  {
    icon: CalendarX,
    title: "Cancellation policy",
    lines: [
      "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.",
      "Review this host's full policy for details.",
    ],
  },
  {
    icon: KeyRound,
    title: "House rules",
    lines: ["Check-in after 2:00 pm", "Checkout before 11:00 am", "3 guests maximum"],
  },
  {
    icon: Shield,
    title: "Safety & property",
    lines: [
      "Carbon monoxide alarm not reported",
      "Smoke alarm not reported",
      "Exterior security cameras on property",
    ],
  },
];

const STAYS = [
  {
    id: 1,
    title: "Beautiful Studio with a view to die for",
    price: "₹23,600",
    rating: "4.91",
    image: "/assets/images/nearby/1.png"
  },
  {
    id: 2,
    title: "NAQAB - 1bhk with private pool",
    price: "₹42,218",
    rating: "4.95",
    image: "/assets/images/nearby/2.png"
  },
  {
    id: 3,
    title: "Greentique Luxury Flat with plunge pool, Calangute",
    price: "₹44,506",
    rating: "4.94",
    image: "/assets/images/nearby/3.png"
  },
  {
    id: 4,
    title: "The Tropical Studio | 5 mins to Beach",
    price: "₹22,824",
    rating: "4.96",
    image: "/assets/images/nearby/4.png"
  },
  {
    id: 5,
    title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
    price: "₹39,942",
    rating: "4.95",
    image: "/assets/images/nearby/5.png"
  },
  {
    id: 6,
    title: "Kanso by Earthen Window | Jacuzzi | Terrace | Pool",
    price: "₹45,648",
    rating: "5.0",
    image: "/assets/images/nearby/6.png"
  },
  {
    id: 7,
    title: "Luxury Apt | Private Pool | 6 Mins from Beach",
    price: "₹48,786",
    rating: "4.93",
    image: "/assets/images/nearby/2.png"
  },
  {
    id: 8,
    title: "Serendipity Cottage - Calm Stay in Calangute-Baga.",
    price: "₹22,824",
    rating: "4.92",
    image: "/assets/images/nearby/8.png"
  }
];

export function ThingsToKnow() {
  const [page, setPage] = useState(1);
  const visibleStays = page === 1 ? STAYS.slice(0, 5) : STAYS.slice(3, 8);

  return (
    <section className="mx-auto max-w-[1280px] border-t border-border px-6 py-12 md:px-10 xl:px-20">
      <h2 className="text-[24px] font-semibold">Things to know</h2>

      <div className="mt-8 grid gap-10 md:grid-cols-3">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <col.icon className="h-7 w-7" strokeWidth={1.4} />
            <h3 className="mt-5 text-[17px] font-semibold">{col.title}</h3>
            {col.lines.map((line) => (
              <p key={line} className="mt-3 text-[14px] font-normal leading-[20px] text-[#222222]">
                {line}
              </p>
            ))}
            <button className="mt-4 text-[15px] font-medium underline">Learn more</button>
          </div>
        ))}
      </div>

      <div className="mt-16 border-t border-border pt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-[24px] font-semibold">More stays nearby</h2>
          <div className="flex items-center gap-[16px]">
            <span className="text-[14px] font-medium text-[#222222]">{page} / 2</span>
            <div className="flex items-center gap-[12px]">
              <button
                onClick={() => setPage(1)}
                disabled={page === 1}
                aria-label="Previous"
                className={`flex h-[32px] w-[32px] items-center justify-center rounded-full border ${page === 1 ? 'border-[#EBEBEB] text-[#B0B0B0]' : 'border-[#B0B0B0] text-[#222222] hover:border-[#222222] hover:shadow-sm'}`}
              >
                <ChevronLeft className="h-[16px] w-[16px]" strokeWidth={2} />
              </button>
              <button
                onClick={() => setPage(2)}
                disabled={page === 2}
                aria-label="Next"
                className={`flex h-[32px] w-[32px] items-center justify-center rounded-full border ${page === 2 ? 'border-[#EBEBEB] text-[#B0B0B0]' : 'border-[#B0B0B0] text-[#222222] hover:border-[#222222] hover:shadow-sm'}`}
              >
                <ChevronRight className="h-[16px] w-[16px]" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
          {visibleStays.map((stay) => (
            <div key={stay.id} className="flex flex-col">
              <img
                src={stay.image}
                alt={stay.title}
                className="aspect-square w-full rounded-xl object-cover"
              />
              <div className="mt-3 flex flex-col">
                <span className="line-clamp-2 text-[15px] font-medium leading-[19px] text-[#222222]">
                  {stay.title}
                </span>
                <div className="mt-1 flex items-center gap-[8px] text-[15px] leading-[19px]">
                  <span className="font-normal text-[#222222]">{stay.price}</span>
                  <div className="flex items-center gap-[4px] font-normal text-[#222222]">
                    <Star className="h-[12px] w-[12px] fill-current" strokeWidth={1} />
                    <span>{stay.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
