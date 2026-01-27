import { useState } from "react";
import { Sidebar } from "../components/dashboard/Sidebar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  DollarSign,
  Download,
  Building2,
  User,
  Clock,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import { useToast } from "../hooks/use-toast";



const monthlyRevenueData = [
  { month: "Jan", convenio: 45000, particular: 28000 },
  { month: "Fev", convenio: 52000, particular: 31000 },
  { month: "Mar", convenio: 48000, particular: 35000 },
  { month: "Abr", convenio: 61000, particular: 42000 },
  { month: "Mai", convenio: 55000, particular: 38000 },
  { month: "Jun", convenio: 67000, particular: 45000 },
];

const paymentDistribution = [
  { name: "Convênio", value: 65, color: "hsl(212, 100%, 62%)" },
  { name: "Particular", value: 35, color: "hsl(145, 63%, 49%)" },
];

const pendingPayments = [
  {
    id: 1,
    patient: "Maria Silva",
    treatment: "Implante",
    value: 3500,
    dueDate: "2024-01-15",
    status: "overdue",
  },
  {
    id: 2,
    patient: "João Santos",
    treatment: "Ortodontia",
    value: 850,
    dueDate: "2024-01-18",
    status: "pending",
  },
];



export default function Financeiro() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [periodFilter, setPeriodFilter] = useState("month");

  const totalPending = pendingPayments.reduce((acc, p) => acc + p.value, 0);

  const handleExportPDF = (type: string) => {
    toast({
      title: "Exportando relatório",
      description: `Relatório de ${type} em processamento...`,
    });
  };

  const filteredPayments = pendingPayments.filter((p) =>
    p.patient.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
       
        <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Financeiro</h1>
            <p className="text-muted-foreground">
              Gestão de faturamento e pagamentos
            </p>
          </div>

          <div className="flex gap-3">
            <Select value={periodFilter} onValueChange={setPeriodFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">Este mês</SelectItem>
                <SelectItem value="year">Este ano</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={() => handleExportPDF("geral")}>
              <Download className="h-4 w-4 mr-2" />
              Exportar PDF
            </Button>
          </div>
        </div>

    
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Kpi title="Faturamento Total" value="R$ 155.000" icon={<DollarSign />} />
          <Kpi title="Convênios" value="R$ 88.000" icon={<Building2 />} />
          <Kpi title="Particular" value="R$ 67.000" icon={<User />} />
          <Kpi
            title="Pendente"
            value={`R$ ${totalPending.toLocaleString()}`}
            icon={<Clock />}
          />
        </div>

       
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Faturamento Mensal</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip
                    formatter={(value?: number) => [
                      `R$ ${(value ?? 0).toLocaleString()}`,
                      "",
                    ]}
                  />
                  <Legend />
                  <Area dataKey="convenio" stroke="#3b82f6" fill="#3b82f6" />
                  <Area dataKey="particular" stroke="#22c55e" fill="#22c55e" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distribuição</CardTitle>
            </CardHeader>
            <CardContent className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={paymentDistribution} dataKey="value">
                    {paymentDistribution.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value?: number) => [`${value ?? 0}%`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

       
        <Card>
          <CardHeader>
            <CardTitle>Pagamentos Pendentes</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              placeholder="Buscar paciente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mb-4"
            />

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Tratamento</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>{p.patient}</TableCell>
                    <TableCell>{p.treatment}</TableCell>
                    <TableCell>
                      R$ {p.value.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      {p.status === "overdue" ? (
                        <Badge variant="destructive">Em atraso</Badge>
                      ) : (
                        <Badge variant="secondary">Pendente</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}



function Kpi({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="p-6 flex justify-between items-center">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className="h-12 w-12 flex items-center justify-center bg-primary/10 rounded-xl">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}
