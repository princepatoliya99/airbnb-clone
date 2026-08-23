import { ChevronDown, Flag, Tag } from "lucide-react";

export function BookingCard() {
  return (
    <div>
      <div className="flex h-[70px] w-[372px] items-center rounded-2xl border border-border px-4">
        <img
          src="/promo-tag.png"
          alt="Promo tag"
          className="h-[32px] w-[32px] shrink-0 object-contain mix-blend-multiply"
        />
        <div className="ml-[12px] flex h-[36px] w-[217px] flex-col justify-center">
          <p className="text-[15px] leading-[18px]">Get 10% off your next stay.</p>
          <button className="text-left text-[15px] font-semibold leading-[18px] underline">
            Terms apply.
          </button>
        </div>
        <button className="ml-[12px] flex h-[34px] w-[65px] items-center justify-center rounded-lg border border-border bg-background text-[14px] font-semibold hover:bg-secondary">
          Claim
        </button>
      </div>

      <div className="mt-[22px] rounded-2xl border border-border p-6 shadow-[var(--shadow-card)]">
        <p className="mb-5 flex h-[31px] w-[322px] items-center text-[22px]">
          <span className="font-semibold underline">₹28,499</span>{" "}
          <span className="ml-1 text-[16px]">for 5 nights</span>
        </p>

        <div className="overflow-hidden rounded-xl border border-border">
          <div className="grid grid-cols-2">
            <div className="border-r border-border px-3 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wide">Check-in</p>
              <p className="text-[14px]">10/18/2026</p>
            </div>
            <div className="px-3 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wide">Checkout</p>
              <p className="text-[14px]">10/23/2026</p>
            </div>
          </div>
          <button className="flex h-[57px] w-full items-center justify-between border-t border-border px-3 text-left">
            <span className="flex flex-col justify-center">
              <span className="text-[10px] font-bold uppercase tracking-wide">Guests</span>
              <span className="text-[14px] leading-tight">2 guests</span>
            </span>
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 rounded-lg bg-secondary py-3 text-center text-[14px]">
          Free cancellation before <span className="font-semibold">17 October</span>
        </p>

        <button className="btn-reserve mt-4 w-full rounded-full py-4 text-[17px] font-semibold">
          Reserve
        </button>
        <p className="mt-4 text-center text-[14px] text-muted-foreground">
          You won't be charged yet
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 text-muted-foreground">
        <Flag className="h-4 w-4" />
        <button className="text-[14px] underline">Report this listing</button>
      </div>
    </div>
  );
}
