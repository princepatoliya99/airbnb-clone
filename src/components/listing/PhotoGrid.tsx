import { useState, useEffect, useCallback, useRef } from "react";
import { Heart, Share, ChevronLeft, Grid3x3, ChevronRight, X } from "lucide-react";

const photo1 = "/assets/images/phototour/1.jpg";
const photo2 = "/assets/images/phototour/2.png";
const photo3 = "/assets/images/phototour/3.png";
const photo4 = "/assets/images/phototour/4.png";
const photo5 = "/assets/images/phototour/5.jpg";

const pGym = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80";
const pExt = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80";
const pPool = "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80";
const pAdd = "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80";

const PHOTO_CATEGORIES = [
  {
    id: "living-room-1",
    title: "Living room 1",
    amenities: "Sofa · Air conditioning · Ceiling fan · TV",
    mainImage: photo1,
    additionalImages: [photo2],
  },
  {
    id: "living-room-2",
    title: "Living room 2",
    amenities: "Ceiling fan · Hot tub",
    mainImage: photo2,
    additionalImages: [photo1],
  },
  {
    id: "full-kitchen",
    title: "Full kitchen",
    amenities: "Freezer · Fridge · Blender · Cooker · Microwave · Toaster · Wine glasses · Coffee · Crockery",
    mainImage: photo3,
    additionalImages: [] as string[],
  },
  {
    id: "bedroom",
    title: "Bedroom",
    amenities: "Double bed · Air conditioning · Bed linen · Clothes storage · Hangers · Wifi",
    mainImage: photo4,
    additionalImages: [] as string[],
  },
  {
    id: "full-bathroom",
    title: "Full bathroom",
    amenities: "Hairdryer · Hot water · Shampoo · Shower gel",
    mainImage: photo3,
    additionalImages: [] as string[],
  },
  {
    id: "gym",
    title: "Gym",
    amenities: "Air conditioning · Exercise equipment · Ceiling fan",
    mainImage: pGym,
    additionalImages: [] as string[],
  },
  {
    id: "exterior",
    title: "Exterior",
    amenities: "Building · Architecture",
    mainImage: photo5,
    additionalImages: [] as string[],
  },
  {
    id: "pool",
    title: "Pool",
    amenities: "Pool",
    mainImage: pPool,
    additionalImages: [] as string[],
  },
  {
    id: "additional-photos",
    title: "Additional photos",
    amenities: "",
    mainImage: pAdd,
    additionalImages: [photo1, photo2, photo3, photo4, photo5],
  },
];

export function PhotoGrid() {
  const [showGallery, setShowGallery] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(PHOTO_CATEGORIES[0]!.id);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [currentGalleryImages, setCurrentGalleryImages] = useState<string[]>([]);

  // Lock body scroll when modal or lightbox is open
  useEffect(() => {
    if (showGallery || lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showGallery, lightboxIndex]);

  // Scroll spy for active category
  useEffect(() => {
    if (!showGallery) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the most visible section
        let maxRatio = 0;
        let mostVisibleId = activeCategoryId;
        
        entries.forEach((entry) => {
          if (entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            mostVisibleId = entry.target.id;
          }
        });

        if (maxRatio > 0.1) {
          setActiveCategoryId(mostVisibleId);
        }
      },
      {
        root: scrollContainerRef.current,
        threshold: [0.1, 0.3, 0.5, 0.7, 0.9],
        rootMargin: "-100px 0px -50% 0px", // Adjust offset for sticky header
      }
    );

    PHOTO_CATEGORIES.forEach((cat) => {
      const el = document.getElementById(cat.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [showGallery, activeCategoryId]);

  // Smooth scroll to category
  const handleScrollToCategory = (id: string) => {
    setActiveCategoryId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openLightbox = (category: typeof PHOTO_CATEGORIES[0], imageIndex: number) => {
    setCurrentGalleryImages([category.mainImage, ...category.additionalImages]);
    setLightboxIndex(imageIndex);
  };

  // Keyboard navigation for lightbox and ESC to close
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      if (lightboxIndex !== null) {
        setLightboxIndex(null);
      } else if (showGallery) {
        setShowGallery(false);
      }
    }
    
    if (lightboxIndex !== null) {
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev !== null && prev < currentGalleryImages.length - 1 ? prev + 1 : prev));
      }
    }
  }, [lightboxIndex, showGallery, currentGalleryImages.length]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (showGallery) {
    return (
      <div 
        ref={scrollContainerRef}
        className="fixed inset-0 z-50 overflow-y-auto bg-[#f7f7f7] animate-in fade-in duration-300"
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-white shadow-sm border-b border-border/40">
          <div className="flex h-[80px] shrink-0 items-center justify-between px-6 md:px-10 max-w-[1440px] mx-auto w-full">
            <button
              onClick={() => setShowGallery(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            >
              <ChevronLeft className="h-6 w-6 text-[#222222]" />
            </button>
            
            <div className="absolute left-1/2 -translate-x-1/2 text-[20px] font-semibold text-[#222222]">
              Photo tour
            </div>
            
            <div className="flex items-center gap-4">
              <button className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-secondary">
                <Share className="h-[18px] w-[18px] text-[#222222]" />
              </button>
              <button className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-secondary">
                <Heart className="h-[18px] w-[18px] text-[#222222]" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Navigation (scrolls with content) */}
        <div className="flex justify-center w-full max-w-[1440px] mx-auto bg-white">
          <div className="flex w-full overflow-x-auto px-6 md:px-10 py-6 gap-3 scrollbar-hide">
            {PHOTO_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleScrollToCategory(cat.id)}
                  className="group flex flex-col items-center gap-2 shrink-0 w-[116px]"
                >
                  <div 
                    className={`h-[116px] w-[116px] overflow-hidden rounded-[12px] transition-all duration-200 ${
                      isActive ? "ring-[2px] ring-offset-2 ring-[#222222]" : "ring-1 ring-black/10 hover:ring-black/20"
                    }`}
                  >
                    <img
                      src={cat.mainImage}
                      alt={cat.title}
                      className={`h-full w-full object-cover transition-transform duration-300 ${!isActive && 'group-hover:brightness-95'}`}
                    />
                  </div>
                  <span className={`text-[14px] text-center w-full truncate transition-colors ${isActive ? 'font-medium text-[#222222]' : 'font-normal text-[#717171] group-hover:text-[#222222]'}`}>
                    {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="mx-auto w-full max-w-[1120px] px-6 md:px-10 py-16 flex flex-col gap-24">
          {PHOTO_CATEGORIES.map((cat) => (
            <section 
              id={cat.id} 
              key={cat.id} 
              className="flex flex-col md:flex-row gap-[10%] scroll-mt-[100px]"
            >
              {/* Left Column (40%) */}
              <div className="md:w-[40%] shrink-0">
                <div className="sticky top-[260px]">
                  <h2 className="text-[32px] md:text-[40px] font-bold leading-[1.15] text-[#222222]">
                    {cat.title}
                  </h2>
                  {cat.amenities && (
                    <p className="mt-[16px] text-[16px] font-normal leading-[1.5] text-gray-500 max-w-[340px]">
                      {cat.amenities}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column (60%) */}
              <div className="md:w-[60%] shrink-0 flex flex-col gap-4">
                {/* Hero Image */}
                <button 
                  onClick={() => openLightbox(cat, 0)}
                  className="w-full overflow-hidden rounded-[16px] bg-secondary text-left block"
                >
                  <img
                    src={cat.mainImage}
                    alt={cat.title}
                    className="h-[420px] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </button>

                {/* Masonry Grid for Additional Images */}
                {cat.additionalImages.length > 0 && (
                  <div className="columns-1 sm:columns-2 gap-4 mt-2">
                    {cat.additionalImages.map((src, idx) => (
                      <button
                        key={idx}
                        onClick={() => openLightbox(cat, idx + 1)}
                        className="w-full mb-4 overflow-hidden rounded-[16px] bg-secondary text-left block break-inside-avoid"
                      >
                        <img
                          src={src}
                          alt={`${cat.title} detail ${idx + 1}`}
                          className="w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Lightbox Overlay */}
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 animate-in fade-in duration-200">
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="absolute right-6 top-6 text-[15px] font-medium text-white">
              {lightboxIndex + 1} / {currentGalleryImages.length}
            </div>

            {lightboxIndex > 0 && (
              <button
                onClick={() => setLightboxIndex((p) => (p !== null ? p - 1 : null))}
                className="absolute left-6 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
            )}

            <div className="max-h-[85vh] max-w-[85vw]">
              <img
                src={currentGalleryImages[lightboxIndex]}
                alt="Fullscreen view"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {lightboxIndex < currentGalleryImages.length - 1 && (
              <button
                onClick={() => setLightboxIndex((p) => (p !== null ? p + 1 : null))}
                className="absolute right-6 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-8 w-8" />
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // Regular page content
  return (
    <section id="photos" className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-20">
      <div className="flex h-[84px] w-full flex-wrap items-center justify-between gap-4">
        <h1 className="text-[26px] font-semibold leading-[30px]">
          Romantic Jacuzzi 1BHK Candolim | Mirashya UG10
        </h1>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-[15px] transition-colors hover:bg-secondary">
            <Share className="h-4 w-4" />
            <span className="font-medium underline">Share</span>
          </button>
          <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-[15px] transition-colors hover:bg-secondary">
            <Heart className="h-4 w-4" />
            <span className="font-medium underline">Save</span>
          </button>
        </div>
      </div>

      <div className="relative grid gap-2 overflow-hidden rounded-xl md:grid-cols-[560px_1fr] cursor-pointer group/grid">
        <div
          className="relative h-[300px] w-full overflow-hidden md:h-[494px]"
          onClick={() => setShowGallery(true)}
        >
          <img
            src={photo1}
            alt="Listing main photo"
            width={1200}
            height={1100}
            className="h-full w-full object-cover transition duration-300 group-hover/grid:brightness-75 hover:!brightness-100"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[photo2, photo3, photo4, photo5].map((src, i) => (
            <div
              key={i}
              className="relative h-[150px] w-full overflow-hidden md:h-[243px]"
              onClick={() => setShowGallery(true)}
            >
              <img
                src={src}
                alt="Listing additional photo"
                width={900}
                height={700}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover/grid:brightness-75 hover:!brightness-100"
              />
            </div>
          ))}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowGallery(true);
          }}
          className="absolute bottom-6 right-6 flex items-center gap-2 rounded-lg border border-foreground bg-background px-4 py-2 text-[15px] font-semibold shadow-soft transition hover:scale-105 active:scale-95"
        >
          <Grid3x3 className="h-4 w-4" />
          Show all photos
        </button>
      </div>
    </section>
  );
}
