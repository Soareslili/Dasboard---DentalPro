import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Search } from "lucide-react";

const patients = [
  { id: 1, name: "Maria Silva", phone: "(11) 98765-4321", lastVisit: "15/11/2025", treatment: "Ortodontia", dentist: "Dr. Carlos", status: "tratamento" },
  { id: 2, name: "João Santos", phone: "(11) 97654-3210", lastVisit: "20/11/2025", treatment: "Implante", dentist: "Dra. Ana", status: "tratamento" },
  { id: 3, name: "Ana Paula", phone: "(11) 96543-2109", lastVisit: "10/11/2025", treatment: "Canal", dentist: "Dr. Pedro", status: "finalizado" },
  { id: 4, name: "Carlos Lima", phone: "(11) 95432-1098", lastVisit: "25/11/2025", treatment: "Limpeza", dentist: "Dra. Julia", status: "revisao" },
  { id: 5, name: "Beatriz Costa", phone: "(11) 94321-0987", lastVisit: "18/11/2025", treatment: "Clareamento", dentist: "Dr. Carlos", status: "tratamento" },
];

const statusConfig = {
  tratamento: { label: "Em Tratamento", color: "bg-primary/10 text-primary" },
  finalizado: { label: "Finalizado", color: "bg-clinical-success/10 text-clinical-success" },
  revisao: { label: "Revisão", color: "bg-clinical-warning/10 text-clinical-warning" },
};

export const PatientsTable = () => {
  return (
    <Card className="p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Pacientes Recentes</h3>
          <p className="text-sm text-muted-foreground">Últimos pacientes cadastrados</p>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Buscar paciente..." 
            className="pl-9"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Paciente</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Telefone</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Última Consulta</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Tratamento</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Dentista</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => {
              const config = statusConfig[patient.status as keyof typeof statusConfig];
              return (
                <tr key={patient.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="font-medium text-foreground">{patient.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-muted-foreground">{patient.phone}</td>
                  <td className="py-4 px-4 text-sm text-muted-foreground">{patient.lastVisit}</td>
                  <td className="py-4 px-4 text-sm text-foreground">{patient.treatment}</td>
                  <td className="py-4 px-4 text-sm text-muted-foreground">{patient.dentist}</td>
                  <td className="py-4 px-4">
                    <Badge className={config.color}>{config.label}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
