import type { Patient } from "../../pages/Pacientes";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Checkbox } from "../../components/ui/checkbox";
import { 
  FileText, 
  Download, 
  Printer, 
  Send, 
  Plus,
  DollarSign,
  Calendar,
  CheckCircle2
} from "lucide-react";
import { useState } from "react";
import { useToast } from "../../hooks/use-toast";

interface TreatmentPlanGeneratorProps {
  patient: Patient;
}

const suggestedTreatments = [
  { id: 1, name: "Limpeza Dental Completa", price: 150, sessions: 1, priority: "high" },
  { id: 2, name: "Restauração em Resina", price: 280, sessions: 1, priority: "high" },
  { id: 3, name: "Aplicação de Flúor", price: 80, sessions: 1, priority: "medium" },
  { id: 4, name: "Clareamento Dental", price: 800, sessions: 3, priority: "low" },
  { id: 5, name: "Avaliação Periodontal", price: 120, sessions: 1, priority: "medium" },
];

const priorityConfig = {
  high: { label: "Alta", className: "bg-destructive text-destructive-foreground" },
  medium: { label: "Média", className: "bg-clinical-warning text-foreground" },
  low: { label: "Baixa", className: "bg-muted text-muted-foreground" },
};

export const TreatmentPlanGenerator = ({ patient }: TreatmentPlanGeneratorProps) => {
  const { toast } = useToast();
  const [selectedTreatments, setSelectedTreatments] = useState<number[]>([1, 2]);

  const toggleTreatment = (id: number) => {
    setSelectedTreatments((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const totalPrice = suggestedTreatments
    .filter((t) => selectedTreatments.includes(t.id))
    .reduce((sum, t) => sum + t.price, 0);

  const totalSessions = suggestedTreatments
    .filter((t) => selectedTreatments.includes(t.id))
    .reduce((sum, t) => sum + t.sessions, 0);

  const handleGenerate = () => {
    toast({
      title: "Plano de tratamento gerado!",
      description: `Plano com ${selectedTreatments.length} procedimentos criado para ${patient.name}.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Plano de Tratamento</h3>
          <p className="text-sm text-muted-foreground">
            Gere um plano personalizado para o paciente
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Adicionar
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Selecionados</p>
              <p className="text-2xl font-bold text-foreground">{selectedTreatments.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-gradient-to-br from-clinical-success/10 to-clinical-success/5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-clinical-success/20">
              <DollarSign className="h-5 w-5 text-clinical-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Valor Total</p>
              <p className="text-2xl font-bold text-foreground">
                R$ {totalPrice.toLocaleString("pt-BR")}
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-gradient-to-br from-clinical-warning/10 to-clinical-warning/5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-clinical-warning/20">
              <Calendar className="h-5 w-5 text-clinical-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Sessões</p>
              <p className="text-2xl font-bold text-foreground">{totalSessions}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Treatments List */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Procedimentos Sugeridos
        </h4>
        {suggestedTreatments.map((treatment) => (
          <div
            key={treatment.id}
            onClick={() => toggleTreatment(treatment.id)}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              selectedTreatments.includes(treatment.id)
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div className="flex items-center gap-4">
              <Checkbox
                checked={selectedTreatments.includes(treatment.id)}
                onCheckedChange={() => toggleTreatment(treatment.id)}
              />
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h4 className="font-medium text-foreground">{treatment.name}</h4>
                  <Badge
                    className={priorityConfig[treatment.priority as keyof typeof priorityConfig].className}
                  >
                    {priorityConfig[treatment.priority as keyof typeof priorityConfig].label}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                  <span>{treatment.sessions} sessão(ões)</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">
                  R$ {treatment.price.toLocaleString("pt-BR")}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div>
          <p className="text-sm text-muted-foreground">Total do plano</p>
          <p className="text-2xl font-bold text-foreground">
            R$ {totalPrice.toLocaleString("pt-BR")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Printer className="h-4 w-4" />
            Imprimir
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            PDF
          </Button>
          <Button variant="outline" className="gap-2">
            <Send className="h-4 w-4" />
            Enviar
          </Button>
          <Button className="gap-2" onClick={handleGenerate}>
            <FileText className="h-4 w-4" />
            Gerar Plano
          </Button>
        </div>
      </div>

      {/* Digital Signature Placeholder */}
      <Card className="p-6 border-dashed">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
            <FileText className="h-6 w-6 text-muted-foreground" />
          </div>
          <h4 className="font-semibold text-foreground mb-1">Assinatura Digital</h4>
          <p className="text-sm text-muted-foreground mb-4">
            O paciente poderá assinar digitalmente o plano de tratamento.
          </p>
          <Button variant="outline" size="sm">
            Solicitar Assinatura
          </Button>
        </div>
      </Card>
    </div>
  );
};
