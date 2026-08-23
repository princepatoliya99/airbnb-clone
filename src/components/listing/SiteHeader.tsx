import { Globe, Menu, Search, User } from "lucide-react";
import { AirbnbLogo } from "./AirbnbLogo";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-[88px] max-w-[1760px] items-center justify-between px-6 md:px-10 xl:px-20">
        <AirbnbLogo />

        <div className="hidden h-[48px] w-[404px] items-center justify-between rounded-full border border-border bg-background pl-4 pr-2 shadow-soft transition-shadow hover:shadow-md md:flex">
          <img
            src="https://em-content.zobj.net/source/apple/391/house-with-garden_1f3e1.png"
            alt="Home"
            className="h-8 w-8 object-contain"
            aria-hidden="true"
          />
          <button className="px-4 text-[14px] font-medium">Anywhere</button>
          <span className="h-6 w-px bg-border" />
          <button className="px-4 text-[14px] font-medium">Anytime</button>
          <span className="h-6 w-px bg-border" />
          <button className="pl-4 pr-3 text-[14px] text-muted-foreground">Add guests</button>
          <button
            aria-label="Search"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-rausch text-background"
          >
            <Search className="h-4 w-4" strokeWidth={3} />
          </button>
        </div>

        <div className="hidden h-[44px] w-[221px] items-center justify-between md:flex">
          <button className="flex h-[44px] w-[125px] items-center justify-center rounded-full text-[15px] font-semibold transition-colors hover:bg-secondary">
            Become a host
          </button>
          <div className="flex items-center gap-2">
            <button
              aria-label="Choose language"
              className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-secondary transition-colors hover:brightness-95"
            >
              <Globe className="h-[18px] w-[18px]" strokeWidth={2} />
            </button>
            <button
              aria-label="Main menu"
              className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-secondary transition-colors hover:brightness-95"
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
