export function AirbnbLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-0 ${className}`}>
      <svg
        viewBox="0 0 24 24"
        className="h-[38px] w-[38px] fill-rausch stroke-background"
        strokeWidth={0.75}
        aria-hidden="true"
      >
        <path d="M12 2c-1.2 0-2.2.7-2.8 1.9C7.5 7 3 14.2 3 17.4 3 20 4.9 22 7.4 22c1.9 0 3.5-1.1 4.6-2.4 1.1 1.3 2.7 2.4 4.6 2.4 2.5 0 4.4-2 4.4-4.6 0-3.2-4.5-10.4-6.2-13.5C14.2 2.7 13.2 2 12 2zm0 2c.4 0 .8.3 1.1.9 1.8 3.3 5.9 9.9 5.9 12.5 0 1.5-1 2.6-2.4 2.6-1.3 0-2.5-1-3.3-2 1.3-1.8 2.2-3.5 2.2-5 0-2-1.5-3.5-3.5-3.5S8.5 11 8.5 13c0 1.5.9 3.2 2.2 5-.8 1-2 2-3.3 2C6 20 5 18.9 5 17.4c0-2.6 4.1-9.2 5.9-12.5.3-.6.7-.9 1.1-.9zm0 7.5c.9 0 1.5.6 1.5 1.5 0 1-.6 2.3-1.5 3.7-.9-1.4-1.5-2.7-1.5-3.7 0-.9.6-1.5 1.5-1.5z" />
      </svg>
      <span className="text-[23px] font-semibold tracking-tighter text-rausch">airbnb</span>
    </div>
  );
}
