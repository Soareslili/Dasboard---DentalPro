import type { Patient } from "../../pages/Pacientes";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { cn } from "../../lib/utils";
import { ScrollArea } from "../../components/ui/scroll-area";

interface PatientsListProps {
  patients: Patient[];
  selectedPatient: Patient | null;
  onSelectPatient: (patient: Patient) => void;
}

const statusConfig = {
  in_treatment: { label: "Em Tratamento", className: "bg-primary text-primary-foreground" },
  finished: { label: "Finalizado", className: "bg-clinical-success text-accent-foreground" },
  review: { label: "Revisão", className: "bg-clinical-warning text-foreground" },
};

export const PatientsList = ({
  patients,
  selectedPatient,
  onSelectPatient,
}: PatientsListProps) => {
  return (
    <Card className="card-shadow h-[calc(100vh-200px)]">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center justify-between">
          Lista de Pacientes
          <Badge variant="secondary">{patients.length}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[calc(100vh-300px)]">
          <div className="space-y-1 px-4 pb-4">
            {patients.map((patient) => (
              <div
                key={patient.id}
                onClick={() => onSelectPatient(patient)}
                className={cn(
                  "p-4 rounded-lg cursor-pointer transition-all duration-200",
                  "hover:bg-muted/70 border border-transparent",
                  selectedPatient?.id === patient.id
                    ? "bg-primary/10 border-primary/30"
                    : "bg-muted/30"
                )}
              >
                <div className="flex items-start gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                      {patient.name.split(" ").slice(0, 2).map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-foreground truncate">
                        {patient.name}
                      </h4>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {patient.phone}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge
                        className={cn(
                          "text-xs",
                          statusConfig[patient.status].className
                        )}
                      >
                        {statusConfig[patient.status].label}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {patient.insurancePlan}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};