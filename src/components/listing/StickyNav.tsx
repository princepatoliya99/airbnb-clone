import { useState, useEffect } from "react";
import { Star } from "lucide-react";

const NAV_ITEMS = [
  { id: "photos", label: "Photos" },
  { id: "amenities", label: "Amenities" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
];

export function StickyNav() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("photos");

  useEffect(() => {
    const handleScroll = () => {
      // Show nav after scrolling past photos (approx 600px or the photo grid height)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      // Trigger when the section top reaches the middle of the viewport
      { rootMargin: "-66px 0px -50% 0px" },
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset by 66px for the sticky nav height
      const y = element.getBoundingClientRect().top + window.scrollY - 66;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div
      className={`fixed left-0 top-0 z-[100] w-full border-b border-border bg-background transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-auto flex h-[66px] max-w-[1280px] items-center justify-between px-6 md:px-10 xl:px-20">
        <nav className="flex h-full items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative flex h-full items-center text-[14px] font-semibold transition-colors ${
                activeSection === item.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="relative pb-[12px]">
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full border-b-[2px] border-foreground" />
                )}
              </span>
            </button>
          ))}
        </nav>

        <div className="hidden w-[372px] items-center justify-end md:flex">
          <div className="flex h-[40px] w-[240px] items-center justify-between">
            <div className="flex h-[40px] flex-col items-start justify-center leading-tight shrink-0">
              <div className="flex items-baseline gap-1 whitespace-nowrap tracking-[-0.01em]">
                <span className="text-[15px] font-semibold text-foreground">₹28,499</span>
                <span className="text-[14px] text-foreground">for 5 nights</span>
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[12px] whitespace-nowrap tracking-[-0.01em]">
                <Star className="h-[10px] w-[10px] fill-foreground text-foreground" />
                <span className="font-semibold text-foreground">4.95</span>
                <span className="text-muted-foreground">· 19 reviews</span>
              </div>
            </div>
            <button className="btn-reserve flex h-[40px] w-[93px] shrink-0 items-center justify-center rounded-full text-[15px] font-semibold transition-transform active:scale-95">
              Reserve
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
