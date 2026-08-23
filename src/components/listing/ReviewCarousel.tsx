import React, { useRef, useEffect } from "react";
import {
  ComfortIcon,
  AccuracyIcon,
  HotTubIcon,
  ConditionIcon,
  HospitalityIcon,
  CleanlinessIcon,
  AmenitiesIcon,
  DecorIcon,
  IndoorSpacesIcon,
  LocationIcon,
} from "./ReviewIcons";

interface ReviewTag {
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  label: string;
  score: number;
}

const TAGS: ReviewTag[] = [
  { Icon: ComfortIcon, label: "Comfort", score: 6 },
  { Icon: AccuracyIcon, label: "Accuracy", score: 5 },
  { Icon: HotTubIcon, label: "Hot tub", score: 5 },
  { Icon: ConditionIcon, label: "Condition", score: 4 },
  { Icon: HospitalityIcon, label: "Hospitality", score: 8 },
  { Icon: CleanlinessIcon, label: "Cleanliness", score: 4 },
  { Icon: AmenitiesIcon, label: "Amenities", score: 2 },
  { Icon: DecorIcon, label: "Decor", score: 2 },
  { Icon: IndoorSpacesIcon, label: "Indoor spaces", score: 2 },
  { Icon: LocationIcon, label: "Location", score: 2 },
];

export function ReviewCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Translate vertical wheel scroll to horizontal scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      // If user is scrolling vertically without shift, translate to horizontal
      if (e.deltaY !== 0 && e.deltaX === 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    // Need passive: false to allow e.preventDefault()
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <div
      ref={scrollRef}
      className="no-scrollbar mt-8 flex w-full items-center gap-3 overflow-x-auto overflow-y-hidden whitespace-nowrap pb-1 focus-visible:outline-none"
      // Added a slight pb-1 so that focus rings aren't clipped by hidden overflow
    >
      {TAGS.map((tag) => (
        <button
          key={tag.label}
          type="button"
          className="flex h-10 shrink-0 items-center gap-2 rounded-[12px] border border-[#DDDDDD] bg-white px-4 py-2 transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <tag.Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="text-[14px] font-semibold text-[#222222]">{tag.label}</span>
          <span className="text-[14px] font-normal text-[#717171]">{tag.score}</span>
        </button>
      ))}
    </div>
  );
}
