import type { Treatment } from "../../pages/Pacientes";
import { Badge } from "../../components/ui/badge";
import { cn } from "../../lib/utils";
import { CheckCircle2, Clock, Calendar, MessageSquare } from "lucide-react";

interface TreatmentTimelineProps {
  treatments: Treatment[];
}

const statusConfig = {
  completed: { 
    label: "Concluído", 
    className: "bg-clinical-success text-accent-foreground",
    icon: CheckCircle2,
    lineColor: "bg-clinical-success"
  },
  in_progress: { 
    label: "Em Andamento", 
    className: "bg-primary text-primary-foreground",
    icon: Clock,
    lineColor: "bg-primary"
  },
  scheduled: { 
    label: "Agendado", 
    className: "bg-muted text-muted-foreground",
    icon: Calendar,
    lineColor: "bg-muted-foreground"
  },
};

export const TreatmentTimeline = ({ treatments }: TreatmentTimelineProps) => {
  const sortedTreatments = [...treatments].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Linha do Tempo de Tratamentos</h3>
          <p className="text-sm text-muted-foreground">Histórico completo de procedimentos realizados</p>
        </div>
        <Badge variant="outline" className="gap-1">
          {treatments.length} tratamentos
        </Badge>
      </div>

      <div className="relative">
        {sortedTreatments.map((treatment, index) => {
          const status = statusConfig[treatment.status];
          const StatusIcon = status.icon;
          const isLast = index === sortedTreatments.length - 1;

          return (
            <div key={treatment.id} className="relative flex gap-4 pb-8">
              {/* Timeline Line */}
              {!isLast && (
                <div className="absolute left-5 top-12 w-0.5 h-[calc(100%-24px)] bg-border" />
              )}

              {/* Icon Circle */}
              <div className={cn(
                "relative z-10 flex items-center justify-center w-10 h-10 rounded-full shrink-0",
                treatment.status === "completed" ? "bg-clinical-success/20" :
                treatment.status === "in_progress" ? "bg-primary/20" : "bg-muted"
              )}>
                <StatusIcon className={cn(
                  "h-5 w-5",
                  treatment.status === "completed" ? "text-clinical-success" :
                  treatment.status === "in_progress" ? "text-primary" : "text-muted-foreground"
                )} />
              </div>

              {/* Content */}
              <div className="flex-1 bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-foreground">{treatment.name}</h4>
                      <Badge className={cn("text-xs", status.className)}>
                        {status.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {treatment.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(treatment.date).toLocaleDateString("pt-BR")}
                      </span>
                      <span>{treatment.dentist}</span>
                    </div>
                    {treatment.notes && (
                      <div className="mt-3 p-3 rounded-lg bg-muted/50 flex items-start gap-2">
                        <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
                        <p className="text-sm text-muted-foreground">{treatment.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {treatments.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Calendar className="h-8 w-8 text-muted-foreground" />
          </div>
          <h4 className="font-semibold text-foreground mb-2">Nenhum tratamento registrado</h4>
          <p className="text-sm text-muted-foreground">
            Os tratamentos realizados aparecerão aqui.
          </p>
        </div>
      )}
    </div>
  );
};
