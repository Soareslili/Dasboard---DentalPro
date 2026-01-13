import type { Appointment } from "../../pages/Pacientes";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";
import { Calendar, Clock, User, Plus, CalendarDays } from "lucide-react";

interface AppointmentsSectionProps {
  appointments: Appointment[];
}

const statusConfig = {
  confirmed: { label: "Confirmada", className: "bg-clinical-success text-accent-foreground" },
  pending: { label: "Pendente", className: "bg-clinical-warning text-foreground" },
  completed: { label: "Realizada", className: "bg-primary text-primary-foreground" },
  cancelled: { label: "Cancelada", className: "bg-destructive text-destructive-foreground" },
};

export const AppointmentsSection = ({ appointments }: AppointmentsSectionProps) => {
  const upcomingAppointments = appointments.filter(
    (apt) => apt.status === "confirmed" || apt.status === "pending"
  );
  const pastAppointments = appointments.filter(
    (apt) => apt.status === "completed" || apt.status === "cancelled"
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Consultas</h3>
          <p className="text-sm text-muted-foreground">Próximas consultas e histórico de atendimentos</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Agendar Consulta
        </Button>
      </div>

      {/* Upcoming Appointments */}
      {upcomingAppointments.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">
            Próximas Consultas
          </h4>
          <div className="space-y-3">
            {upcomingAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-4 rounded-xl border border-border bg-gradient-to-r from-primary/5 to-transparent hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex flex-col items-center justify-center">
                      <span className="text-lg font-bold text-primary">
                        {new Date(apt.date).getDate()}
                      </span>
                      <span className="text-xs text-primary uppercase">
                        {new Date(apt.date).toLocaleDateString("pt-BR", { month: "short" })}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{apt.treatment}</h4>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {apt.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {apt.dentist}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge className={cn(statusConfig[apt.status].className)}>
                    {statusConfig[apt.status].label}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Past Appointments */}
      {pastAppointments.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">
            Histórico
          </h4>
          <div className="space-y-2">
            {pastAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="font-medium text-foreground">{apt.treatment}</span>
                      <span className="text-muted-foreground mx-2">•</span>
                      <span className="text-sm text-muted-foreground">
                        {new Date(apt.date).toLocaleDateString("pt-BR")} às {apt.time}
                      </span>
                    </div>
                  </div>
                  <Badge variant="outline" className={cn("text-xs", statusConfig[apt.status].className)}>
                    {statusConfig[apt.status].label}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {appointments.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <CalendarDays className="h-8 w-8 text-muted-foreground" />
          </div>
          <h4 className="font-semibold text-foreground mb-2">Nenhuma consulta agendada</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Agende uma consulta para este paciente.
          </p>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Agendar Primeira Consulta
          </Button>
        </div>
      )}
    </div>
  );
};
