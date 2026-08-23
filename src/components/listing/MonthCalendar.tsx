const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

export function MonthCalendar({
  title,
  daysInMonth,
  startWeekday,
  selected = [],
}: {
  title: string;
  daysInMonth: number;
  startWeekday: number;
  selected?: number[];
}) {
  const cells: (number | null)[] = [
    ...Array.from({ length: startWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div>
      <p className="mb-4 text-center text-[17px] font-semibold">{title}</p>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {DAY_LABELS.map((d, i) => (
          <span key={i} className="py-1 text-[13px] font-medium text-muted-foreground">
            {d}
          </span>
        ))}
        {cells.map((day, i) => (
          <span
            key={i}
            className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-[14px] ${
              day && selected.includes(day)
                ? "bg-foreground text-background"
                : day
                  ? "hover:bg-secondary"
                  : ""
            }`}
          >
            {day ?? ""}
          </span>
        ))}
      </div>
    </div>
  );
}
