import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

import { DollarSign, TrendingUp, FileText } from "lucide-react";

export const FinancialSummary = () => {
  return (
    <Card className="p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Resumo Financeiro</h3>
          <p className="text-sm text-muted-foreground">Novembro 2025</p>
        </div>
        <DollarSign className="w-5 h-5 text-clinical-success" />
      </div>

      <div className="space-y-6">
        <div className="p-4 rounded-lg bg-gradient-to-br from-clinical-success/10 to-clinical-success/5">
          <p className="text-sm font-medium text-muted-foreground mb-1">Total Faturado</p>
          <h4 className="text-3xl font-bold text-clinical-success mb-2">R$ 125.840,00</h4>
          <div className="flex items-center gap-2 text-sm text-clinical-success">
            <TrendingUp className="w-4 h-4" />
            <span>+12% vs mês anterior</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-secondary">
            <p className="text-xs font-medium text-muted-foreground mb-1">Convênios</p>
            <p className="text-xl font-bold text-foreground">R$ 48.320,00</p>
            <p className="text-xs text-muted-foreground mt-1">38.4% do total</p>
          </div>
          <div className="p-4 rounded-lg bg-secondary">
            <p className="text-xs font-medium text-muted-foreground mb-1">Particular</p>
            <p className="text-xl font-bold text-foreground">R$ 77.520,00</p>
            <p className="text-xs text-muted-foreground mt-1">61.6% do total</p>
          </div>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer">
          <FileText className="w-4 h-4 mr-2" />
          Gerar Relatório Completo
        </Button>
      </div>
    </Card>
  );
};