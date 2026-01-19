import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from "date-fns";
import { ptBR } from "date-fns/locale";

interface CalendarMiniProps {
  selectedDate: Date;
  onSelect: (date: Date) => void;
}

export function CalendarMini({ selectedDate, onSelect }: CalendarMiniProps) {
  const start = startOfMonth(selectedDate);
  const end = endOfMonth(selectedDate);

  const days = eachDayOfInterval({ start, end });

  const firstDayWeek = getDay(start); // 0 = domingo

  return (
    <div className="w-full">
      <h3 className="text-center font-medium mb-3">
        {format(selectedDate, "MMMM yyyy", { locale: ptBR })}
      </h3>

      {/* Cabeçalho dos dias */}
      <div className="grid grid-cols-7 text-center text-xs font-medium text-muted-foreground mb-2">
        <span>Dom</span>
        <span>Seg</span>
        <span>Ter</span>
        <span>Qua</span>
        <span>Qui</span>
        <span>Sex</span>
        <span>Sáb</span>
      </div>

      {/* Grid do calendário */}
      <div className="grid grid-cols-7 gap-1">
        {/* Espaços vazios antes do primeiro dia */}
        {Array.from({ length: firstDayWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="h-9" />
        ))}

        {days.map((day) => {
          const isSelected =
            format(day, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");

          return (
            <button
              key={day.toISOString()}
              onClick={() => onSelect(day)}
              className={`h-9 rounded-lg text-sm transition-all ${
                isSelected
                  ? "bg-primary text-white"
                  : "bg-muted hover:bg-primary/10"
              }`}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>
    </div>
  );
}
