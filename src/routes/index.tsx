import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { AmenitiesSection } from "@/components/listing/AmenitiesSection";
import { SiteHeader } from "@/components/listing/SiteHeader";
import { Laurel } from "@/components/listing/Laurel";
import { PhotoGrid } from "@/components/listing/PhotoGrid";
import { BookingCard } from "@/components/listing/BookingCard";
import { DualCalendar } from "@/components/listing/DualCalendar";
import { ReviewsSection } from "@/components/listing/ReviewsSection";
import { MapSection } from "@/components/listing/MapSection";
import { HostSection } from "@/components/listing/HostSection";
import { ThingsToKnow } from "@/components/listing/ThingsToKnow";
import { PoolLadderIcon, FanIcon, DoorIcon } from "@/components/listing/HighlightIcons";
import hostLogo from "@/assets/host-logo.png";

const TITLE = "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 — Airbnb";
const DESCRIPTION =
  "Cozy 1BHK in the heart of Candolim, Goa with a private jacuzzi, pool, fast WiFi and self check-in. Guest favourite rated 4.95 from 19 reviews.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const HIGHLIGHTS = [
  {
    icon: PoolLadderIcon,
    title: "Outdoor entertainment",
    text: "The pool and alfresco dining are great for summer trips.",
  },
  {
    icon: FanIcon,
    title: "Designed for staying cool",
    text: "Beat the heat with the A/C and ceiling fan.",
  },
  {
    icon: DoorIcon,
    title: "Self check-in",
    text: "You can check in with the building staff.",
  },
];

import { StickyNav } from "@/components/listing/StickyNav";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <StickyNav />
      <SiteHeader />
      <PhotoGrid />

      <div className="mx-auto grid max-w-[1280px] gap-[96px] px-6 pb-10 pt-[48px] md:px-10 xl:px-20 lg:grid-cols-[1fr_372px]">
        <div className="flex flex-col">
          <div className="flex w-[652px] flex-col">
            <h2 className="text-[22px] font-semibold leading-[26px]">
              Entire serviced apartment in Candolim, India
            </h2>
            <p className="mt-1 text-[16px] leading-[20px]">
              3 guests · 1 bedroom · 1 bed · 1 bathroom
            </p>
          </div>

          <div className="mt-6 flex h-[81px] w-[652px] items-center rounded-xl border border-border">
            {/* Left Section */}
            <div className="flex h-full w-[168px] shrink-0 items-center justify-center">
              <img
                src="/guest-favourite-perfect.png"
                alt="Guest favourite badge"
                className="w-[120px] object-contain mix-blend-multiply"
              />
            </div>

            {/* Middle Section */}
            <div className="flex h-full w-[280px] shrink-0 flex-col items-center justify-center">
              <div className="text-[14px] font-medium leading-[18px]">
                One of the most loved homes on Airbnb,
                <br />
                according to guests
              </div>
            </div>

            {/* Right Section */}
            <div className="flex h-full w-[204px] shrink-0 items-center justify-center gap-5">
              <div className="flex flex-col items-center justify-center">
                <span className="text-[22px] font-bold leading-6">4.95</span>
                <span className="mt-0.5 text-[10px] tracking-[0.1em]">★★★★★</span>
              </div>
              <div className="h-8 w-[1px] bg-border" />
              <div className="flex flex-col items-center justify-center">
                <span className="text-[22px] font-bold leading-6">19</span>
                <span className="mt-0.5 text-[12px] font-semibold">Reviews</span>
              </div>
            </div>
          </div>

          <div className="flex h-[98px] w-[652px] items-center gap-4">
            <img
              src={hostLogo}
              alt="Mirashya Homes"
              className="h-14 w-14 rounded-full object-cover"
            />
            <div>
              <p className="text-[17px] font-semibold">Hosted by Mirashya Homes</p>
              <p className="text-[15px] text-muted-foreground">2 years hosting</p>
            </div>
          </div>

          <div className="mt-6 space-y-8">
            {HIGHLIGHTS.map((h) => (
              <div key={h.title} className="flex gap-6">
                <h.icon className="mt-1 h-6 w-6 shrink-0" strokeWidth={1.4} />
                <div>
                  <p className="text-[16px] font-semibold">{h.title}</p>
                  <p className="text-[15px] text-muted-foreground">{h.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-border pt-8 w-full max-w-[652px]">
            <div className="mb-6 flex items-center rounded-lg bg-secondary p-4 text-[16px]">
              <span>
                Some info has been automatically translated.{" "}
                <button className="font-semibold underline">Show original</button>
              </span>
            </div>

            <p className="text-[16px] leading-[24px] tracking-[-0.01em] text-foreground">
              🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy
              1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind.
              Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors.
              Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍸,
              it's ideal for couples seeking romance, relaxation, and a touch of luxury in North
              Goa. ❤️🌴
            </p>

            <button className="mt-[27px] flex items-center font-semibold text-[16px]">
              <span className="underline">Show less</span>
              <ChevronRight className="ml-0.5 h-5 w-5 stroke-[2px]" />
            </button>
          </div>

          <div className="mt-10 border-t border-border pt-10">
            <h2 className="text-[24px] font-semibold">Where you'll sleep</h2>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <img
                  src="/sleep-bedroom.png"
                  alt="Bedroom"
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                />
                <div className="mt-4">
                  <p className="text-[16px] font-semibold">Bedroom</p>
                  <p className="text-[14px] text-muted-foreground text-[oklch(0.4_0_0)]">
                    1 double bed
                  </p>
                </div>
              </div>
              <div>
                <img
                  src="/sleep-living.png"
                  alt="Living room"
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                />
                <div className="mt-4">
                  <p className="text-[16px] font-semibold">Living room</p>
                  <p className="text-[14px] text-muted-foreground text-[oklch(0.4_0_0)]">1 sofa</p>
                </div>
              </div>
            </div>
          </div>

          <AmenitiesSection />

          <div className="mt-10 border-t border-border pt-10">
            <DualCalendar />
          </div>
        </div>

        <aside className="lg:sticky lg:top-[100px] lg:self-start">
          <BookingCard />
        </aside>
      </div>

      <ReviewsSection />
      <MapSection />
      <HostSection />
      <ThingsToKnow />
    </div>
  );
}
