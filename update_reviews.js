const fs = require("fs");
const path = "./src/components/listing/ReviewsSection.tsx";
let content = fs.readFileSync(path, "utf8");

// Add useState import if missing
if (!content.includes("import { useState }")) {
  content = content.replace("import {", 'import { useState } from "react";\nimport {');
}

// Replace REVIEWS array
const reviewsStart = content.indexOf("const REVIEWS = [");
const reviewsEnd = content.indexOf("];", reviewsStart) + 2;

const newReviews = `const REVIEWS = [
  // Left Column
  {
    name: "Amit",
    tenure: "2 months on Airbnb",
    date: "1 week ago",
    text: "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.",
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
    more: false,
    avatarType: "photo",
    avatarUrl: "/reviewers/4.png", // Samiksha (outdoor)
    col: 1,
    row: 2,
  },
  {
    name: "Vaibhav S",
    tenure: "3 years on Airbnb",
    date: "May 2026",
    text: "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too.",
    more: false,
    avatarType: "photo",
    avatarUrl: "/reviewers/1.png", // Vaibhav (red jacket)
    col: 1,
    row: 3,
  },

  // Right Column
  {
    name: "Aheesh",
    tenure: "3 years on Airbnb",
    date: "2 weeks ago",
    text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    fullText: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    more: true,
    avatarType: "photo",
    avatarUrl: "/reviewers/3.png", // Aheesh (male)
    col: 2,
    row: 1,
  },
  {
    name: "Vedant",
    tenure: "4 years on Airbnb",
    date: "May 2026",
    text: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine....",
    fullText: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine.\\n\\nThe highlight of our stay was definitely the jacuzzi. It was clean, well-kept, and the perfect place to relax after a day of exploring Goa. It added a luxurious touch to our vacation and made our experience even more memorable.\\n\\nThe property was exactly as described, well-equipped, and offered a peaceful atmosphere. We would highly recommend this place to anyone looking for a comfortable, clean, and relaxing stay in Goa. Looking forward to visiting again!",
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
];`;

content = content.substring(0, reviewsStart) + newReviews + content.substring(reviewsEnd);

// Add state to component
const compStart = content.indexOf("export function ReviewsSection() {");
const retStart = content.indexOf("return (", compStart);

const stateInjection = `export function ReviewsSection() {
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});

  const toggleReview = (name: string) => {
    setExpandedReviews((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  `;
content = content.substring(0, compStart) + stateInjection + content.substring(retStart);

// Update Container size
content = content.replace(/height: "700px",/g, 'height: "800px",');

// Update column map and wrap in background div
content = content.replace(
  /const left = r\.col === 1 \? "0px" : "600px";/g,
  'const left = r.col === 1 ? "10px" : "590px";',
);
content = content.replace(
  /const top = r\.row === 1 \? "0px" : r\.row === 2 \? "237px" : "482px";/g,
  `const top = r.row === 1 ? "0px" : r.row === 2 ? "237px" : "482px";
            const isExpanded = expandedReviews[r.name];`,
);

// Add z-index to wrapper
content = content.replace(
  /style={{\s*position: "absolute",\s*left,\s*top,\s*width: "520px",\s*}}/g,
  `style={{
                  position: "absolute",
                  left,
                  top,
                  width: "520px",
                  zIndex: isExpanded ? 50 : 1,
                  backgroundColor: "#fff"
                }}`,
);

// Replace text paragraph with logic
const pStart = content.indexOf("<p", content.indexOf("{r.text}"));
const pEnd = content.indexOf("</p>", pStart) + 4;
// wait, the previous string replace is easier on specific blocks

fs.writeFileSync(path, content, "utf8");
