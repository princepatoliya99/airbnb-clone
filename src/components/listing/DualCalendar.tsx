import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function DualCalendar() {
  const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

  // Helper to generate month arrays
  // October 2026: 31 days. Starts on Thursday (4).
  const octCells: (number | null)[] = [
    ...Array.from({ length: 4 }, () => null),
    ...Array.from({ length: 31 }, (_, i) => i + 1),
  ];

  // November 2026: 30 days. Starts on Sunday (0).
  const novCells: (number | null)[] = [
    ...Array.from({ length: 0 }, () => null),
    ...Array.from({ length: 30 }, (_, i) => i + 1),
  ];

  const disabledNovDays = [18, 19, 20, 21, 22, 23, 24, 29, 30];

  const renderCell = (day: number | null, month: "Oct" | "Nov") => {
    if (!day) return <div className="h-12 w-full" />;

    const isStart = month === "Oct" && day === 18;
    const isEnd = month === "Oct" && day === 23;
    const isInRange = month === "Oct" && day > 18 && day < 23;
    const isDisabled = month === "Nov" && disabledNovDays.includes(day);

    return (
      <div className="relative flex h-12 w-full items-center justify-center">
        {/* Continuous gray background span for ranges */}
        {(isInRange || isStart || isEnd) && (
          <div
            className={`absolute inset-y-0 bg-[#F7F7F7] ${
              isStart ? "left-1/2 right-0" : isEnd ? "left-0 right-1/2" : "inset-x-0"
            }`}
          />
        )}

        {/* The actual date circle/text */}
        <span
          className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-[14px] font-medium ${
            isStart || isEnd
              ? "bg-[#222222] text-white"
              : isDisabled
                ? "text-[#EBEBEB] line-through decoration-[#EBEBEB]"
                : "text-[#222222] hover:border hover:border-black"
          }`}
        >
          {day}
        </span>
      </div>
    );
  };

  return (
    <div className="w-full max-w-[750px]">
      {/* Header */}
      <h2 className="text-[22px] font-semibold text-[#222222]">5 nights in Candolim</h2>
      <p className="mt-1 text-[14px] text-[#717171]">18 Oct 2026 - 23 Oct 2026</p>

      {/* Calendars Container */}
      <div className="relative mt-8">
        {/* Global Navigation Chevrons */}
        <div className="absolute top-0 z-10 flex w-full items-center justify-between">
          <button className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-neutral-100">
            <ChevronLeft className="h-5 w-5 text-[#222222]" />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-neutral-100">
            <ChevronRight className="h-5 w-5 text-[#222222]" />
          </button>
        </div>

        {/* Side-by-side grids */}
        <div className="flex gap-12">
          {/* October */}
          <div className="flex-1">
            <p className="mb-4 flex h-8 items-center justify-center text-center text-[16px] font-semibold text-[#222222]">
              October 2026
            </p>
            <div className="grid grid-cols-7 text-center">
              {DAY_LABELS.map((d, i) => (
                <span key={i} className="mb-2 py-2 text-[12px] font-medium text-[#717171]">
                  {d}
                </span>
              ))}
              {octCells.map((day, i) => (
                <React.Fragment key={i}>{renderCell(day, "Oct")}</React.Fragment>
              ))}
            </div>
          </div>

          {/* November */}
          <div className="flex-1">
            <p className="mb-4 flex h-8 items-center justify-center text-center text-[16px] font-semibold text-[#222222]">
              November 2026
            </p>
            <div className="grid grid-cols-7 text-center">
              {DAY_LABELS.map((d, i) => (
                <span key={i} className="mb-2 py-2 text-[12px] font-medium text-[#717171]">
                  {d}
                </span>
              ))}
              {novCells.map((day, i) => (
                <React.Fragment key={i}>{renderCell(day, "Nov")}</React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="mt-10 flex items-center justify-between">
        <button className="flex h-[22px] w-[30px] items-center justify-center rounded-[4px] border border-[#B0B0B0] bg-white text-[#222222] transition hover:border-black">
          <svg
            viewBox="0 0 20 14"
            width="20"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="block"
          >
            <rect x="1" y="1" width="18" height="12" rx="2.5" />
            <line x1="7" y1="9" x2="13" y2="9" />
          </svg>
        </button>
        <button className="text-[14px] font-semibold text-[#222222] underline hover:text-black">
          Clear dates
        </button>
      </div>
    </div>
  );
}
