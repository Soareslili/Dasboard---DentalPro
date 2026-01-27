import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  type Locale,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "../../lib/utils";

interface CalendarMiniProps {
  selected?: Date;
  onSelect?: (date?: Date) => void;
  locale?: Locale;
  className?: string;
}

export function CalendarMini({
  selected,
  onSelect,
  locale = ptBR,
  className,
}: CalendarMiniProps) {
  const currentDate = selected ?? new Date();

  const start = startOfMonth(currentDate);
  const end = endOfMonth(currentDate);

  const days = eachDayOfInterval({ start, end });
  const firstDayWeek = getDay(start); // 0 = domingo

  return (
    <div className={cn("w-full", className)}>
      <h3 className="text-center font-medium mb-3 capitalize">
        {format(currentDate, "MMMM yyyy", { locale })}
      </h3>

      <div className="grid grid-cols-7 text-center text-xs font-medium text-muted-foreground mb-2">
        <span>Dom</span>
        <span>Seg</span>
        <span>Ter</span>
        <span>Qua</span>
        <span>Qui</span>
        <span>Sex</span>
        <span>Sáb</span>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDayWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="h-9" />
        ))}

        {days.map((day) => {
          const isSelected =
            format(day, "yyyy-MM-dd") ===
            format(currentDate, "yyyy-MM-dd");

          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => onSelect?.(day)}
              className={cn(
                "h-9 rounded-lg text-sm transition-all",
                isSelected
                  ? "bg-primary text-white"
                  : "bg-muted hover:bg-primary/10"
              )}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>
    </div>
  );
}
