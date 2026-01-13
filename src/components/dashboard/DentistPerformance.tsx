import { Card } from "../../components/ui/card";
import { Progress } from "../../components/ui/progress";

const dentists = [
  { id: 1, name: "Dr. Carlos Mendes", appointments: 42, successRate: 96, treatments: 128 },
  { id: 2, name: "Dra. Ana Paula", appointments: 38, successRate: 94, treatments: 115 },
  { id: 3, name: "Dr. Pedro Silva", appointments: 35, successRate: 92, treatments: 102 },
  { id: 4, name: "Dra. Julia Santos", appointments: 31, successRate: 98, treatments: 95 },
];

export const DentistPerformance = () => {
  return (
    <Card className="p-6 border border-border">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Desempenho de Dentistas</h3>
        <p className="text-sm text-muted-foreground">Métricas do mês atual</p>
      </div>

      <div className="space-y-6">
        {dentists.map((dentist) => (
          <div key={dentist.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                  <span className="text-sm font-semibold text-white">
                    {dentist.name.split(' ')[0][0]}{dentist.name.split(' ')[1][0]}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">{dentist.name}</p>
                  <p className="text-sm text-muted-foreground">{dentist.appointments} atendimentos</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-clinical-success">{dentist.successRate}%</p>
                <p className="text-xs text-muted-foreground">Taxa de sucesso</p>
              </div>
            </div>
            <Progress value={dentist.successRate} className="h-2" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total de tratamentos</span>
              <span className="font-semibold text-foreground">{dentist.treatments}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};