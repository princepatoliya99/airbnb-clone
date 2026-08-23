import {
  Armchair,
  Bath,
  CheckCircle2,
  Dumbbell,
  Fan,
  Flame,
  Gift,
  Grid,
  Home,
  Image as ImageIcon,
  KeyRound,
  Map as MapIcon,
  MapPin,
  MessageSquare,
  Microwave,
  Monitor,
  MonitorPlay,
  Package,
  ParkingCircle,
  Refrigerator,
  SignalHigh,
  Snowflake,
  Sofa,
  Sparkles,
  SprayCan,
  Tag,
  Utensils,
  WashingMachine,
  Wifi,
} from "lucide-react";
import { useState } from "react";
import { Laurel } from "./Laurel";
import { CleanlinessIcon } from "./CleanlinessIcon";
import { ReviewCarousel } from "./ReviewCarousel";

const CATEGORY_SCORES = [
  { label: "Cleanliness", value: "5.0", Icon: CleanlinessIcon },
  { label: "Accuracy", value: "5.0", Icon: CheckCircle2 },
  { label: "Check-in", value: "5.0", Icon: KeyRound },
  { label: "Communication", value: "5.0", Icon: MessageSquare },
  { label: "Location", value: "4.8", Icon: MapIcon },
  { label: "Value", value: "4.8", Icon: Tag },
];

const REVIEWS = [
  {
    name: "Amit",
    tenure: "2 months on Airbnb",
    date: "1 week ago",
    text: "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.",
    fullText:
      "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.",
    more: false,
    avatarType: "initial",
    initialBg: "#F3E8D7",
    initialColor: "#B57A1A",
    initial: "A",
    col: 1,
    row: 1,
  },
  {
    name: "Samiksha",
    tenure: "8 months on Airbnb",
    date: "May 2026",
    text: "the host nitish was really great help",
    fullText: "the host nitish was really great help",
    more: false,
    avatarType: "photo",
    avatarUrl: "/reviewers/4.png",
    col: 1,
    row: 2,
  },
  {
    name: "Vaibhav S",
    tenure: "3 years on Airbnb",
    date: "May 2026",
    text: "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too.",
    fullText:
      "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too.",
    more: false,
    avatarType: "photo",
    avatarUrl: "/reviewers/1.png",
    col: 1,
    row: 3,
  },
  {
    name: "Aheesh",
    tenure: "3 years on Airbnb",
    date: "2 weeks ago",
    text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    fullText:
      "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    more: true,
    avatarType: "photo",
    avatarUrl: "/reviewers/3.png",
    col: 2,
    row: 1,
  },
  {
    name: "Vedant",
    tenure: "4 years on Airbnb",
    date: "May 2026",
    text: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine....",
    fullText:
      "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine.\n\nThe highlight of our stay was definitely the jacuzzi. It was clean, well-kept, and the perfect place to relax after a day of exploring Goa. It added a luxurious touch to our vacation and made our experience even more memorable.\n\nThe property was exactly as described, well-equipped, and offered a peaceful atmosphere. We would highly recommend this place to anyone looking for a comfortable, clean, and relaxing stay in Goa. Looking forward to visiting again!",
    more: true,
    avatarType: "initial",
    initialBg: "#EEE6F7",
    initialColor: "#8A6BC5",
    initial: "V",
    col: 2,
    row: 2,
  },
  {
    name: "Mohd",
    tenure: "5 years on Airbnb",
    date: "May 2026",
    text: "Great place. Exactly as described in the listing.",
    more: false,
    avatarType: "photo",
    avatarUrl: "/reviewers/2.png", // Mohd (brunette)
    col: 2,
    row: 3,
  },
];

function Stars() {
  return (
    <div className="flex items-center gap-[2px]">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          viewBox="0 0 32 32"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "12px", height: "12px", fill: "rgb(34,34,34)" }}
        >
          <path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 0 0-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 0 0 1.483 1.061L16 25.951l8.625 4.997a1 1 0 0 0 1.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 0 0-.541-1.735l-9.86-1.271-4.127-8.885a1 1 0 0 0-1.814 0z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});

  const toggleReview = (name: string) => {
    setExpandedReviews((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const renderCard = (r: any) => {
    const isExpanded = expandedReviews[r.name];
    return (
      <div key={r.name} className="flex w-[520px] flex-col">
        <div className="flex items-center" style={{ gap: "14px" }}>
          {r.avatarType === "initial" ? (
            <span
              className="flex shrink-0 items-center justify-center font-semibold"
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "999px",
                backgroundColor: r.initialBg,
                color: r.initialColor,
                fontSize: "18px",
              }}
            >
              {r.initial}
            </span>
          ) : (
            <img
              src={r.avatarUrl}
              alt={r.name}
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "999px",
                objectFit: "cover",
              }}
            />
          )}
          <div className="flex flex-col justify-center">
            <p
              style={{
                fontSize: "18px",
                fontWeight: 500,
                color: "rgb(34,34,34)",
                lineHeight: 1,
                margin: 0,
                padding: 0,
              }}
            >
              {r.name}
            </p>
            <p
              style={{
                fontSize: "16px",
                fontWeight: 400,
                color: "rgb(113,113,113)",
                lineHeight: 1,
                margin: 0,
                padding: 0,
                marginTop: "4px",
              }}
            >
              {r.tenure}
            </p>
          </div>
        </div>

        <div className="flex items-center" style={{ marginTop: "12px", gap: "4px" }}>
          <Stars />
          <span style={{ fontSize: "14px", color: "rgb(34,34,34)", margin: "0 2px" }}>·</span>
          <span style={{ fontSize: "16px", fontWeight: 400, color: "rgb(34,34,34)" }}>
            {r.date}
          </span>
        </div>

        <div
          style={{
            marginTop: "8px",
            fontSize: "15px",
            lineHeight: "21px",
            fontWeight: 400,
            color: "rgb(34,34,34)",
            padding: 0,
          }}
        >
          {(isExpanded && r.fullText ? r.fullText : r.text)
            .split("\n")
            .map((line: string, idx: number) => (
              <p
                key={idx}
                style={{ margin: 0, padding: 0, minHeight: line === "" ? "21px" : "auto" }}
              >
                {line}
              </p>
            ))}
        </div>

        {r.more && (
          <button
            onClick={() => toggleReview(r.name)}
            className="hover:text-black transition-colors"
            style={{
              marginTop: "4px",
              fontSize: "15px",
              fontWeight: 600,
              color: "rgb(34,34,34)",
              textDecoration: "underline",
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            {isExpanded ? "Show less" : "Show more"}
          </button>
        )}
      </div>
    );
  };

  return (
    <section id="reviews" className="border-t border-border py-14">
      <div className="mx-auto max-w-[1120px] px-6 md:px-10 xl:px-0">
        <div className="flex h-[313px] w-full flex-col items-center justify-center text-center">
          <div className="flex h-[143px] w-full items-center justify-center">
            <img
              src="/rating-495.png"
              alt="4.95 rating"
              className="h-[143px] w-[347px] object-contain mix-blend-multiply"
            />
          </div>
          <h2 className="mt-[8px] h-[31px] w-full text-[26px] font-semibold leading-[31px] text-[#222222]">
            Guest favourite
          </h2>
          <p className="mx-auto mt-2 max-w-[480px] text-[16px] text-[#222222]">
            This home is a guest favourite based on ratings, reviews and reliability
          </p>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[1120px] px-6 md:px-10 xl:px-0">
        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-7 md:divide-x md:divide-[#DDDDDD]">
          <div className="md:pr-6">
            <p className="mb-3 text-[14px] font-medium text-[#222222]">Overall rating</p>
            {[5, 4, 3, 2, 1].map((n) => (
              <div key={n} className="mb-1 flex items-center gap-3">
                <span className="w-2.5 text-[12px] font-medium text-[#222222]">{n}</span>
                <span className="h-[4px] flex-1 rounded-full bg-[#DDDDDD]">
                  <span
                    className="block h-[4px] rounded-full bg-[#222222]"
                    style={{ width: n === 5 ? "96%" : n === 4 ? "3px" : "0%" }}
                  />
                </span>
              </div>
            ))}
          </div>
          {CATEGORY_SCORES.map((c) => (
            <div key={c.label} className="flex flex-col md:pl-6">
              <p className="text-[14px] font-medium text-[#222222]">{c.label}</p>
              <p className="mt-2 text-[19px] font-semibold text-[#222222]">{c.value}</p>
              <c.Icon className="mt-4 h-9 w-9 text-[#222222]" strokeWidth={1.25} />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto" style={{ width: "1120px", marginTop: "62px", marginBottom: "40px" }}>
        <div className="grid grid-cols-2 items-start" style={{ columnGap: "60px", rowGap: "48px" }}>
          {renderCard(REVIEWS.find((r) => r.name === "Amit"))}
          {renderCard(REVIEWS.find((r) => r.name === "Aheesh"))}
          {renderCard(REVIEWS.find((r) => r.name === "Samiksha"))}
          {renderCard(REVIEWS.find((r) => r.name === "Vedant"))}
          {renderCard(REVIEWS.find((r) => r.name === "Vaibhav S"))}
          {renderCard(REVIEWS.find((r) => r.name === "Mohd"))}
        </div>

        <button
          className="flex items-center justify-center transition-colors hover:bg-[rgb(247,247,247)]"
          style={{
            marginTop: "40px",
            width: "190px",
            height: "49px",
            fontSize: "16px",
            fontWeight: 600,
            color: "rgb(34,34,34)",
            border: "1px solid rgb(34,34,34)",
            borderRadius: "12px",
            backgroundColor: "white",
          }}
        >
          Show all 19 reviews
        </button>
      </div>
    </section>
  );
}
