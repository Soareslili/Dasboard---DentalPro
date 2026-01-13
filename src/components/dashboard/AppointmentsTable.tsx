import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Clock } from "lucide-react";

const appointments = [
  { id: 1, patient: "Maria Silva", time: "09:00", treatment: "Limpeza", status: "confirmada" },
  { id: 2, patient: "João Santos", time: "10:30", treatment: "Ortodontia", status: "pendente" },
  { id: 3, patient: "Ana Paula", time: "14:00", treatment: "Canal", status: "confirmada" },
  { id: 4, patient: "Carlos Lima", time: "15:30", treatment: "Implante", status: "realizada" },
  { id: 5, patient: "Beatriz Costa", time: "16:00", treatment: "Revisão", status: "cancelada" },
];

const statusConfig = {
  confirmada: { label: "Confirmada", variant: "default" as const, color: "bg-clinical-success/10 text-clinical-success" },
  pendente: { label: "Pendente", variant: "secondary" as const, color: "bg-clinical-warning/10 text-clinical-warning" },
  realizada: { label: "Realizada", variant: "outline" as const, color: "bg-muted text-muted-foreground" },
  cancelada: { label: "Cancelada", variant: "destructive" as const, color: "bg-destructive/10 text-destructive" },
};

export const AppointmentsTable = () => {
  return (
    <Card className="p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Consultas de Hoje</h3>
          <p className="text-sm text-muted-foreground">Agenda do dia atual</p>
        </div>
        <Clock className="w-5 h-5 text-primary" />
      </div>

      <div className="space-y-4">
        {appointments.map((appointment) => {
          const config = statusConfig[appointment.status as keyof typeof statusConfig];
          return (
            <div
              key={appointment.id}
              className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">
                    {appointment.patient.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{appointment.patient}</p>
                  <p className="text-sm text-muted-foreground">{appointment.treatment}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-muted-foreground">{appointment.time}</span>
                <Badge className={config.color}>{config.label}</Badge>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};