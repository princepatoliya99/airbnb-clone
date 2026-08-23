import { ChevronRight, Home, Minus, Plus, Search } from "lucide-react";

export function MapSection() {
  return (
    <section
      id="location"
      className="mx-auto max-w-[1280px] border-t border-border px-6 py-12 md:px-10 xl:px-20"
    >
      <h2 className="text-[24px] font-semibold">Where you'll be</h2>
      <p className="mt-3 text-[16px]">Candolim, Goa, India</p>

      <div className="relative mt-6 h-[420px] w-full overflow-hidden rounded-xl bg-[oklch(0.95_0.03_150)]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, oklch(0.83 0.06 245) 0%, oklch(0.83 0.06 245) 38%, oklch(0.95 0.03 150) 38.2%, oklch(0.95 0.03 150) 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, oklch(0.85 0.02 150) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.85 0.02 150) 1px, transparent 1px)",
            backgroundSize: "180px 140px",
          }}
        />
        <span className="absolute left-[24%] top-[28%] h-32 w-32 rounded-full bg-[oklch(0.9_0.06_140)]" />
        <span className="absolute left-[62%] top-[52%] h-40 w-40 rounded-full bg-[oklch(0.9_0.06_140)]" />

        <button
          aria-label="Search map"
          className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-background shadow-soft"
        >
          <Search className="h-4 w-4" strokeWidth={2} />
        </button>
        <div className="absolute right-5 top-5 flex flex-col gap-2">
          <button
            aria-label="Zoom in"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-background shadow-soft"
          >
            <Plus className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button
            aria-label="Zoom out"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-background shadow-soft"
          >
            <Minus className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
        <span className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground shadow-card">
          <Home className="h-8 w-8 text-background" strokeWidth={1.5} />
        </span>
      </div>

      <p className="mt-[18px] text-[16px]">Exact location will be provided after booking.</p>

      <h3 className="mt-[40px] text-[16px] font-semibold">Neighbourhood highlights</h3>
      <p className="mt-3 text-[16px] leading-[24px]">
        Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to
        beaches, cafés, and popular attractions.
      </p>

      <button className="mt-4 flex items-center gap-1 text-[16px] font-medium font-semibold underline">
        Show more <ChevronRight className="h-5 w-5" strokeWidth={2} />
      </button>
    </section>
  );
}
