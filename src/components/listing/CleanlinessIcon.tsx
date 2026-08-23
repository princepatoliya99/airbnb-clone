import * as React from "react";

export function CleanlinessIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={props.strokeWidth || 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Bottle base, neck, and slope */}
      <path d="M14 11v4l-6 6v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6l-6-6v-4" />

      {/* Wave inside */}
      <path d="M8 21c4 0 5 4 8 4s4-4 8-4" />

      {/* Nozzle head (left rounded part) */}
      <path d="M12.5 6h7.5v5h-7.5a2.5 2.5 0 0 1 0-5z" />

      {/* Nozzle tip (right square part) */}
      <path d="M20 6h4v5h-4z" />

      {/* Trigger */}
      <path d="M18 11c1.5 1.5 2 3.5 0 5" />

      {/* Spray dots */}
      <circle cx="27" cy="5" r="1" fill="currentColor" stroke="none" />
      <circle cx="30" cy="8" r="1" fill="currentColor" stroke="none" />
      <circle cx="27" cy="11" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
