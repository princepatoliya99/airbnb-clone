export function Laurel({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`${className} ${flip ? "scale-x-[-1]" : ""}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M 20 28 C 12 32, 4 22, 10 8" />
      <path d="M 17 29 C 22 30, 24 24, 23 21 C 19 21, 16 25, 17 29 Z" />
      <path d="M 10 26 C 4 24, 2 18, 4 15 C 8 16, 11 20, 10 26 Z" />
      <path d="M 7 19 C 13 18, 17 12, 15 9 C 11 10, 8 14, 7 19 Z" />
      <path d="M 7 11 C 3 6, 4 2, 7 2 C 10 5, 10 9, 7 11 Z" />
      <path d="M 10 8 C 10 2, 15 2, 17 4 C 15 8, 12 9, 10 8 Z" />
    </svg>
  );
}
