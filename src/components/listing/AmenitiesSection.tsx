import { useState, useEffect } from "react";
import {
  KitchenIcon,
  WorkspaceIcon,
  PoolIcon,
  CarbonAlarmIcon,
  HotTubIcon,
  SmokeAlarmIcon,
  CameraIcon,
  PawPrintIcon,
} from "./CustomAmenityIcons";

import {
  Utensils,
  Monitor,
  Waves,
  PawPrint,
  Wifi,
  CarFront,
  ShieldOff,
  Bath,
  Cctv,
  Wind,
  SprayCan,
  Droplet,
  ThermometerSun,
  WashingMachine,
  Shirt,
  BedDouble,
  Blinds,
  Archive,
  Baby,
  Tv,
  Snowflake,
  Fan,
  Refrigerator,
  Microwave,
  ChefHat,
  Coffee,
  Wine,
  Package,
  Blend,
  DoorOpen,
  Sun,
  Dumbbell,
  Sparkles,
  CalendarDays,
  Key,
  X,
} from "lucide-react";

// For missing exact icons, using close approximations
const ToasterIcon = Package;

const SECTION_AMENITIES = [
  { icon: KitchenIcon, label: "Kitchen", available: true },
  { icon: Wifi, label: "Wifi", available: true },
  { icon: WorkspaceIcon, label: "Dedicated workspace", available: true },
  { icon: CarFront, label: "Free parking on premises", available: true },
  { icon: PoolIcon, label: "Pool", available: true },
  { icon: HotTubIcon, label: "Hot tub", available: true },
  { icon: PawPrintIcon, label: "Pets allowed", available: true },
  { icon: CameraIcon, label: "Exterior security cameras on property", available: true },
  { icon: CarbonAlarmIcon, label: "Carbon monoxide alarm", available: false },
  { icon: SmokeAlarmIcon, label: "Smoke alarm", available: false },
];

const MODAL_CATEGORIES = [
  {
    title: "Bathroom",
    items: [
      { icon: Wind, label: "Hairdryer" },
      { icon: SprayCan, label: "Cleaning products" },
      { icon: Droplet, label: "Shampoo" },
      { icon: ThermometerSun, label: "Hot water" },
      { icon: Droplet, label: "Shower gel" },
    ],
  },
  {
    title: "Bedroom and laundry",
    items: [
      { icon: WashingMachine, label: "Washing machine" },
      { icon: Shirt, label: "Hangers" },
      { icon: BedDouble, label: "Bed linen" },
      { icon: Blinds, label: "Room-darkening blinds" },
      { icon: Package, label: "Iron" },
      { icon: Archive, label: "Clothes storage" },
      { icon: Baby, label: "Cot" },
    ],
  },
  {
    title: "Entertainment",
    items: [{ icon: Tv, label: "TV" }],
  },
  {
    title: "Family",
    items: [{ icon: Baby, label: "Cot" }],
  },
  {
    title: "Heating and cooling",
    items: [
      { icon: Snowflake, label: "Air conditioning" },
      { icon: Fan, label: "Ceiling fan" },
    ],
  },
  {
    title: "Home safety",
    items: [
      { icon: CameraIcon, label: "Exterior security cameras on property" },
      { icon: CarbonAlarmIcon, label: "Carbon monoxide alarm", available: false },
      { icon: SmokeAlarmIcon, label: "Smoke alarm", available: false },
    ],
  },
  {
    title: "Internet and office",
    items: [
      { icon: Wifi, label: "Wifi" },
      { icon: WorkspaceIcon, label: "Dedicated workspace" },
    ],
  },
  {
    title: "Kitchen and dining",
    items: [
      { icon: KitchenIcon, label: "Kitchen" },
      { icon: Refrigerator, label: "Fridge" },
      { icon: Snowflake, label: "Freezer" },
      { icon: Microwave, label: "Microwave" },
      { icon: ChefHat, label: "Cooking basics" },
      { icon: Utensils, label: "Crockery and cutlery" },
      { icon: Coffee, label: "Kettle" },
      { icon: Coffee, label: "Coffee" },
      { icon: Wine, label: "Wine glasses" },
      { icon: ToasterIcon, label: "Toaster" },
      { icon: Blend, label: "Blender" },
      { icon: ChefHat, label: "Cooker" },
    ],
  },
  {
    title: "Location features",
    items: [{ icon: DoorOpen, label: "Private entrance" }],
  },
  {
    title: "Outdoor",
    items: [
      { icon: Sun, label: "Patio or balcony" },
      { icon: Utensils, label: "Outdoor dining area" },
    ],
  },
  {
    title: "Parking and facilities",
    items: [
      { icon: CarFront, label: "Free parking on premises" },
      { icon: PoolIcon, label: "Pool" },
      { icon: HotTubIcon, label: "Hot tub" },
      { icon: Dumbbell, label: "Gym" },
    ],
  },
  {
    title: "Services",
    items: [
      { icon: PawPrintIcon, label: "Pets allowed" },
      { icon: Sparkles, label: "Cleaning available during stay" },
      { icon: CalendarDays, label: "Long-term stays allowed" },
      { icon: Key, label: "Self check-in" },
    ],
  },
];

export function AmenitiesSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    if (isModalOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isModalOpen]);

  return (
    <>
      <div id="amenities" className="mt-10 scroll-mt-[100px] border-t border-border pt-10">
        <h2 className="text-[22px] font-semibold text-[#222222]">What this place offers</h2>
        <div className="mt-6 grid gap-y-4 sm:grid-cols-2">
          {SECTION_AMENITIES.map((a) => {
            const isUnavailable = a.available === false;
            return (
              <div key={a.label} className="flex items-center gap-4">
                <a.icon
                  className={`h-[24px] w-[24px] ${isUnavailable ? "text-[#717171]" : "text-[#222222]"}`}
                  strokeWidth={1.25}
                />
                <span
                  className={`text-[16px] font-normal ${
                    isUnavailable ? "text-[#717171] line-through decoration-1" : "text-[#222222]"
                  }`}
                >
                  {a.label}
                </span>
              </div>
            );
          })}
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-8 rounded-lg border border-[#222222] bg-white px-6 py-[13px] text-[16px] font-semibold text-[#222222] transition-colors hover:bg-[#F7F7F7]"
        >
          Show all 50 amenities
        </button>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 transition-opacity"
          onClick={() => setIsModalOpen(false)}
          aria-modal="true"
          role="dialog"
        >
          {/* Modal Container */}
          <div
            className="relative flex h-full w-full flex-col bg-white sm:h-[85vh] sm:max-h-[800px] sm:w-[780px] sm:rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 flex h-[64px] items-center border-b border-border bg-white px-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F7F7F7] transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5 text-[#222222]" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 md:px-10">
              <h2 className="text-[28px] font-bold text-[#222222] mb-8">What this place offers</h2>

              {MODAL_CATEGORIES.map((category) => (
                <div key={category.title} className="mb-10">
                  <h3 className="mb-6 text-[22px] font-semibold text-[#222222]">
                    {category.title}
                  </h3>
                  <div className="flex flex-col gap-6">
                    {category.items.map((item) => {
                      const isUnavailable = (item as any).available === false;
                      return (
                        <div key={item.label} className="flex items-center gap-4">
                          <item.icon
                            className={`h-[24px] w-[24px] ${isUnavailable ? "text-[#717171]" : "text-[#222222]"}`}
                            strokeWidth={1.25}
                          />
                          <span
                            className={`text-[16px] font-normal ${
                              isUnavailable
                                ? "text-[#717171] line-through decoration-1"
                                : "text-[#222222]"
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
