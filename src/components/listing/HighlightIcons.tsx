export function PoolLadderIcon(props: any) {
  return (
    <img
      src="/highlight-1.png"
      alt="Outdoor entertainment"
      className={`${props.className || "h-6 w-6"} object-contain mix-blend-multiply`}
    />
  );
}

export function FanIcon(props: any) {
  return (
    <div
      className={`${props.className || "h-6 w-6"} mix-blend-multiply`}
      style={{
        backgroundImage: "url('/highlight-icons.png')",
        backgroundSize: "100% auto",
        backgroundPosition: "center 50%",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}

export function DoorIcon(props: any) {
  return (
    <div
      className={`${props.className || "h-6 w-6"} mix-blend-multiply`}
      style={{
        backgroundImage: "url('/highlight-icons.png')",
        backgroundSize: "100% auto",
        backgroundPosition: "center 94%",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
