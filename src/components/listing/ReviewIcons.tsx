import React from "react";

export const ComfortIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Wooden legs */}
    <rect x="5" y="16" width="2" height="4" fill="#8B5A2B" rx="1" />
    <rect x="17" y="16" width="2" height="4" fill="#8B5A2B" rx="1" />
    {/* Backrest */}
    <path d="M4 11C4 9.89543 4.89543 9 6 9H18C19.1046 9 20 9.89543 20 11V16H4V11Z" fill="#388E3C" />
    {/* Main seat */}
    <path d="M4 11C4 9.89543 4.89543 9 6 9H18C19.1046 9 20 9.89543 20 11V14H4V11Z" fill="#4CAF50" />
    {/* Armrests */}
    <path d="M2 13C2 11.8954 2.89543 11 4 11V17H2V13Z" fill="#2E7D32" />
    <path d="M22 13C22 11.8954 21.1046 11 20 11V17H22V13Z" fill="#2E7D32" />
    {/* Yellow cushion */}
    <circle cx="16" cy="12" r="2" fill="#FBC02D" />
  </svg>
);

export const AccuracyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="12" cy="12" r="10" fill="#4CAF50" />
    <circle cx="12" cy="11" r="10" fill="#66BB6A" />
    <rect
      x="7"
      y="7"
      width="10"
      height="10"
      rx="2"
      fill="#FFFFFF"
      filter="drop-shadow(0px 2px 2px rgba(0,0,0,0.15))"
    />
    <path
      d="M10 12L11.5 13.5L14 10"
      stroke="#4CAF50"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HotTubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Wooden barrel base */}
    <path
      d="M4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12V10H4V12Z"
      fill="#8D6E63"
    />
    <path
      d="M4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12V11H4V12Z"
      fill="#795548"
    />
    <ellipse cx="12" cy="10" rx="8" ry="3" fill="#6D4C41" />
    {/* Blue water */}
    <ellipse cx="12" cy="10" rx="7" ry="2" fill="#4FC3F7" />
    <ellipse cx="12" cy="10.5" rx="7" ry="2" fill="#29B6F6" />
    {/* Metal bands */}
    <rect x="3" y="14" width="18" height="1.5" fill="#5D4037" />
    <rect x="3" y="17" width="18" height="1.5" fill="#5D4037" />
  </svg>
);

export const ConditionIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Bucket body */}
    <path
      d="M6 10L7 20C7 21.1046 7.89543 22 9 22H15C16.1046 22 17 21.1046 17 20L18 10"
      fill="#E0E0E0"
    />
    <path
      d="M6 10L7 20C7 21.1046 7.89543 22 9 22H15C16.1046 22 17 21.1046 17 20L18 10H6Z"
      fill="#F5F5F5"
    />
    {/* Inside & Paint surface */}
    <ellipse cx="12" cy="10" rx="6" ry="2" fill="#BDBDBD" />
    <ellipse cx="12" cy="9.5" rx="6" ry="2" fill="#E53935" />
    {/* Red paint drips */}
    <path d="M8 10V14C8 14.5523 8.44772 15 9 15C9.55228 15 10 14.5523 10 14V10" fill="#E53935" />
    <path d="M13 10V12C13 12.5523 13.4477 13 14 13C14.5523 13 15 12.5523 15 12V10" fill="#E53935" />
    {/* Metallic Handle */}
    <path
      d="M5 10C5 6.13401 8.13401 3 12 3C15.866 3 19 6.13401 19 10"
      stroke="#9E9E9E"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const HospitalityIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Pink Box */}
    <rect x="5" y="10" width="14" height="11" rx="1" fill="#F48FB1" />
    <rect x="4" y="7" width="16" height="3" rx="0.5" fill="#F06292" />
    {/* Red Ribbon Cross */}
    <rect x="11" y="7" width="2" height="14" fill="#E53935" />
    <rect x="4" y="7" width="16" height="3" rx="0.5" fill="#E53935" fillOpacity="0.1" />
    {/* Red Bow */}
    <path d="M12 7C12 7 9 3 10 5C11 7 12 7 12 7Z" fill="#E53935" />
    <path d="M12 7C12 7 15 3 14 5C13 7 12 7 12 7Z" fill="#E53935" />
  </svg>
);

export const CleanlinessIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Bucket body */}
    <path
      d="M6 11L7 20C7 21.1046 7.89543 22 9 22H15C16.1046 22 17 21.1046 17 20L18 11"
      fill="#4FC3F7"
    />
    <path
      d="M6 11L7 20C7 21.1046 7.89543 22 9 22H15C16.1046 22 17 21.1046 17 20L18 11H6Z"
      fill="#29B6F6"
    />
    <ellipse cx="12" cy="11" rx="6" ry="2" fill="#03A9F4" />
    {/* Soap bubbles */}
    <circle cx="10" cy="9" r="2.5" fill="#FFFFFF" fillOpacity="0.9" />
    <circle cx="14" cy="10" r="2" fill="#FFFFFF" fillOpacity="0.8" />
    <circle cx="11" cy="12" r="1.5" fill="#FFFFFF" fillOpacity="0.7" />
    {/* Handle */}
    <path
      d="M5 11C5 7.13401 8.13401 4 12 4C15.866 4 19 7.13401 19 11"
      stroke="#B0BEC5"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const AmenitiesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Bottom folded towel */}
    <rect x="5" y="16" width="14" height="4" rx="2" fill="#E0E0E0" />
    <rect x="5" y="15" width="14" height="4" rx="2" fill="#F5F5F5" />
    {/* Top folded towel */}
    <rect x="6" y="12" width="12" height="4" rx="2" fill="#E0E0E0" />
    <rect x="6" y="11" width="12" height="4" rx="2" fill="#FFFFFF" />
    {/* Pink lotus flower */}
    <path d="M12 11C12 11 10 7 11 9C12 11 12 11 12 11Z" fill="#F48FB1" />
    <path d="M12 11C12 11 14 7 13 9C12 11 12 11 12 11Z" fill="#F48FB1" />
    <path d="M12 11C12 11 12 6 12 7C12 9 12 11 12 11Z" fill="#F06292" />
  </svg>
);

export const DecorIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Wooden frame */}
    <rect x="4" y="4" width="16" height="16" rx="1" fill="#795548" />
    <rect x="6" y="6" width="12" height="12" fill="#FFFFFF" />
    {/* Colorful art pieces */}
    <path d="M6 18L12 10L18 18H6Z" fill="#4CAF50" />
    <path d="M14 18L18 14L18 18H14Z" fill="#81C784" />
    <circle cx="9" cy="9" r="1.5" fill="#FFCA28" />
  </svg>
);

export const IndoorSpacesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Legs */}
    <rect x="5" y="17" width="2" height="3" fill="#795548" rx="1" />
    <rect x="17" y="17" width="2" height="3" fill="#795548" rx="1" />
    {/* Backrest */}
    <path d="M6 7C6 5.89543 6.89543 5 8 5H16C17.1046 5 18 5.89543 18 7V13H6V7Z" fill="#8D6E63" />
    {/* Seat */}
    <path d="M6 13H18V17H6V13Z" fill="#A1887F" />
    {/* Armrests */}
    <path d="M4 10C4 8.89543 4.89543 8 6 8V15H4V10Z" fill="#795548" />
    <path d="M20 10C20 8.89543 19.1046 8 18 8V15H20V10Z" fill="#795548" />
    {/* Tufted buttons */}
    <circle cx="10" cy="9" r="0.75" fill="#5D4037" />
    <circle cx="14" cy="9" r="0.75" fill="#5D4037" />
  </svg>
);

export const LocationIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Shadow / Base pin */}
    <path
      d="M12 22C12 22 19 14.5 19 10C19 6.13401 15.866 3 12 3C8.13401 3 5 6.13401 5 10C5 14.5 12 22 12 22Z"
      fill="#E53935"
    />
    {/* Primary glossy red shape */}
    <path
      d="M12 21C12 21 18 14 18 10C18 6.68629 15.3137 4 12 4C8.68629 4 6 6.68629 6 10C6 14 12 21 12 21Z"
      fill="#FF5A5F"
    />
    {/* White center */}
    <circle cx="12" cy="10" r="3" fill="#FFFFFF" />
  </svg>
);
