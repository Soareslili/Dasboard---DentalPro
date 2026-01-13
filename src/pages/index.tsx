import { Sidebar } from "../components/dashboard/Sidebar";
import { MetricCard } from "../components/dashboard/MetricCard";
import { AppointmentsTable } from "../components/dashboard/AppointmentsTable";
import { ChartsSection } from "../components/dashboard/ChartsSection";
import { PatientsTable } from "../components/dashboard/PatientsTable";
import { DentistPerformance } from "../components/dashboard/DentistPerformance";
import { FinancialSummary } from "../components/dashboard/FinancialSummary";
import { Users, Calendar, DollarSign, UserCheck, TrendingUp } from "lucide-react";
import { Button } from "../components/ui/button";

const Index = () => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-clinical-dark mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Transformando gestão odontológica em excelência administrativa.
              </p>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Calendar className="w-4 h-4 mr-2" />
              Nova Consulta
            </Button>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <MetricCard
              title="Pacientes Ativos"
              value={324}
              icon={Users}
              trend={{ value: "+12% este mês", isPositive: true }}
            />
            <MetricCard
              title="Consultas Hoje"
              value={18}
              icon={Calendar}
              trend={{ value: "5 pendentes", isPositive: true }}
            />
            <MetricCard
              title="Faturamento Mensal"
              value="R$ 125.8k"
              icon={DollarSign}
              trend={{ value: "+8.2% vs mês anterior", isPositive: true }}
              variant="success"
            />
            <MetricCard
              title="Taxa de Aprovação"
              value="94%"
              icon={TrendingUp}
              trend={{ value: "+2% este mês", isPositive: true }}
              variant="success"
            />
            <MetricCard
              title="Dentistas Ativos"
              value={12}
              icon={UserCheck}
            />
          </div>

          {/* Charts Section */}
          <ChartsSection />

          {/* Appointments & Financial Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <AppointmentsTable />
            </div>
            <div>
              <FinancialSummary />
            </div>
          </div>

          {/* Patients Table */}
          <PatientsTable />

          {/* Dentist Performance */}
          <DentistPerformance />
        </div>
      </main>
    </div>
  );
};

export default Index;
