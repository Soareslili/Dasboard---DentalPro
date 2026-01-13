import { useState } from "react";
import { Sidebar } from "../components/dashboard/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  FileText, 
  Download, 
  Search,
  Filter,
  CreditCard,
  Building2,
  User,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Printer,
  Eye
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  AreaChart,
  Area
} from "recharts";
import { useToast } from "../hooks/use-toast";

// Mock data
const monthlyRevenueData = [
  { month: "Jan", convenio: 45000, particular: 28000, total: 73000 },
  { month: "Fev", convenio: 52000, particular: 31000, total: 83000 },
  { month: "Mar", convenio: 48000, particular: 35000, total: 83000 },
  { month: "Abr", convenio: 61000, particular: 42000, total: 103000 },
  { month: "Mai", convenio: 55000, particular: 38000, total: 93000 },
  { month: "Jun", convenio: 67000, particular: 45000, total: 112000 },
  { month: "Jul", convenio: 72000, particular: 48000, total: 120000 },
  { month: "Ago", convenio: 69000, particular: 52000, total: 121000 },
  { month: "Set", convenio: 75000, particular: 55000, total: 130000 },
  { month: "Out", convenio: 78000, particular: 58000, total: 136000 },
  { month: "Nov", convenio: 82000, particular: 62000, total: 144000 },
  { month: "Dez", convenio: 88000, particular: 67000, total: 155000 },
];

const paymentDistribution = [
  { name: "Convênio", value: 65, color: "hsl(212, 100%, 62%)" },
  { name: "Particular", value: 35, color: "hsl(145, 63%, 49%)" },
];

const treatmentRevenueData = [
  { name: "Implantes", value: 45000 },
  { name: "Ortodontia", value: 38000 },
  { name: "Endodontia", value: 28000 },
  { name: "Limpeza", value: 15000 },
  { name: "Clareamento", value: 12000 },
  { name: "Restauração", value: 18000 },
];

const pendingPayments = [
  { id: 1, patient: "Maria Silva", treatment: "Implante Dentário", value: 3500, dueDate: "2024-01-15", status: "overdue", daysOverdue: 5 },
  { id: 2, patient: "João Santos", treatment: "Ortodontia", value: 850, dueDate: "2024-01-18", status: "pending", daysOverdue: 0 },
  { id: 3, patient: "Ana Oliveira", treatment: "Canal", value: 1200, dueDate: "2024-01-20", status: "pending", daysOverdue: 0 },
  { id: 4, patient: "Carlos Pereira", treatment: "Clareamento", value: 600, dueDate: "2024-01-10", status: "overdue", daysOverdue: 10 },
  { id: 5, patient: "Lucia Ferreira", treatment: "Limpeza", value: 250, dueDate: "2024-01-22", status: "pending", daysOverdue: 0 },
  { id: 6, patient: "Pedro Almeida", treatment: "Restauração", value: 450, dueDate: "2024-01-08", status: "overdue", daysOverdue: 12 },
];

const recentTransactions = [
  { id: 1, patient: "Roberto Lima", treatment: "Consulta", value: 150, date: "2024-01-20", type: "particular", method: "PIX" },
  { id: 2, patient: "Fernanda Costa", treatment: "Limpeza", value: 200, date: "2024-01-20", type: "convenio", method: "Convênio" },
  { id: 3, patient: "Marcos Souza", treatment: "Restauração", value: 380, date: "2024-01-19", type: "particular", method: "Cartão" },
  { id: 4, patient: "Julia Martins", treatment: "Ortodontia", value: 850, date: "2024-01-19", type: "convenio", method: "Convênio" },
  { id: 5, patient: "Ricardo Gomes", treatment: "Canal", value: 1100, date: "2024-01-18", type: "particular", method: "Boleto" },
];

const invoices = [
  { id: "NF-2024-001", patient: "Maria Silva", value: 3500, date: "2024-01-15", status: "emitida" },
  { id: "NF-2024-002", patient: "João Santos", value: 850, date: "2024-01-16", status: "emitida" },
  { id: "NF-2024-003", patient: "Ana Oliveira", value: 1200, date: "2024-01-17", status: "pendente" },
  { id: "NF-2024-004", patient: "Carlos Pereira", value: 600, date: "2024-01-18", status: "emitida" },
  { id: "NF-2024-005", patient: "Lucia Ferreira", value: 250, date: "2024-01-19", status: "cancelada" },
];

const Financeiro = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [periodFilter, setPeriodFilter] = useState("month");

  const handleExportPDF = (reportType: string) => {
    toast({
      title: "Exportando relatório",
      description: `O relatório de ${reportType} está sendo gerado em PDF...`,
    });
    setTimeout(() => {
      toast({
        title: "Download iniciado",
        description: "O arquivo PDF foi gerado com sucesso!",
      });
    }, 2000);
  };

  const handleMarkAsPaid = (paymentId: number) => {
    toast({
      title: "Pagamento confirmado",
      description: "O pagamento foi marcado como recebido.",
    });
  };

  const handleSendReminder = (paymentId: number) => {
    toast({
      title: "Lembrete enviado",
      description: "Um lembrete de pagamento foi enviado ao paciente.",
    });
  };

  const filteredPayments = pendingPayments.filter(payment => {
    const matchesSearch = payment.patient.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || payment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPending = pendingPayments.reduce((acc, p) => acc + p.value, 0);
  const totalOverdue = pendingPayments.filter(p => p.status === "overdue").reduce((acc, p) => acc + p.value, 0);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Financeiro</h1>
            <p className="text-muted-foreground mt-1">Gestão completa de faturamento e pagamentos</p>
          </div>
          <div className="flex gap-3">
            <Select value={periodFilter} onValueChange={setPeriodFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Esta semana</SelectItem>
                <SelectItem value="month">Este mês</SelectItem>
                <SelectItem value="quarter">Trimestre</SelectItem>
                <SelectItem value="year">Este ano</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => handleExportPDF("geral")} className="gap-2">
              <Download className="h-4 w-4" />
              Exportar PDF
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="card-shadow border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Faturamento Total</p>
                  <p className="text-2xl font-bold text-foreground">R$ 155.000</p>
                  <div className="flex items-center gap-1 mt-1">
                    <ArrowUpRight className="h-4 w-4 text-accent" />
                    <span className="text-sm text-accent font-medium">+12.5%</span>
                    <span className="text-xs text-muted-foreground">vs mês anterior</span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Convênios</p>
                  <p className="text-2xl font-bold text-foreground">R$ 88.000</p>
                  <div className="flex items-center gap-1 mt-1">
                    <ArrowUpRight className="h-4 w-4 text-accent" />
                    <span className="text-sm text-accent font-medium">+8.2%</span>
                    <span className="text-xs text-muted-foreground">57% do total</span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Particular</p>
                  <p className="text-2xl font-bold text-foreground">R$ 67.000</p>
                  <div className="flex items-center gap-1 mt-1">
                    <ArrowUpRight className="h-4 w-4 text-accent" />
                    <span className="text-sm text-accent font-medium">+15.3%</span>
                    <span className="text-xs text-muted-foreground">43% do total</span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <User className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-shadow border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pendente</p>
                  <p className="text-2xl font-bold text-foreground">R$ {totalPending.toLocaleString()}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <ArrowDownRight className="h-4 w-4 text-destructive" />
                    <span className="text-sm text-destructive font-medium">R$ {totalOverdue.toLocaleString()}</span>
                    <span className="text-xs text-muted-foreground">em atraso</span>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart */}
          <Card className="card-shadow border-0 lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Faturamento Mensal</CardTitle>
              <Button variant="outline" size="sm" onClick={() => handleExportPDF("faturamento")}>
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </Button>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyRevenueData}>
                    <defs>
                      <linearGradient id="colorConvenio" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(212, 100%, 62%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(212, 100%, 62%)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorParticular" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(145, 63%, 49%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(145, 63%, 49%)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                    <XAxis dataKey="month" stroke="hsl(224, 20%, 50%)" fontSize={12} />
                    <YAxis stroke="hsl(224, 20%, 50%)" fontSize={12} tickFormatter={(value) => `${value/1000}k`} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(0, 0%, 100%)', 
                        border: '1px solid hsl(220, 13%, 91%)',
                        borderRadius: '8px'
                      }}
                      formatter={(value: number) => [`R$ ${value.toLocaleString()}`, '']}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="convenio" name="Convênio" stroke="hsl(212, 100%, 62%)" fillOpacity={1} fill="url(#colorConvenio)" />
                    <Area type="monotone" dataKey="particular" name="Particular" stroke="hsl(145, 63%, 49%)" fillOpacity={1} fill="url(#colorParticular)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Payment Distribution */}
          <Card className="card-shadow border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold">Distribuição por Tipo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={paymentDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {paymentDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [`${value}%`, '']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                {paymentDistribution.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-muted-foreground">{item.name}: {item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Treatment Revenue Chart */}
        <Card className="card-shadow border-0 mb-8">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold">Receita por Tratamento</CardTitle>
            <Button variant="outline" size="sm" onClick={() => handleExportPDF("tratamentos")}>
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={treatmentRevenueData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" horizontal={true} vertical={false} />
                  <XAxis type="number" stroke="hsl(224, 20%, 50%)" fontSize={12} tickFormatter={(value) => `R$ ${value/1000}k`} />
                  <YAxis type="category" dataKey="name" stroke="hsl(224, 20%, 50%)" fontSize={12} width={100} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(0, 0%, 100%)', 
                      border: '1px solid hsl(220, 13%, 91%)',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`R$ ${value.toLocaleString()}`, 'Receita']}
                  />
                  <Bar dataKey="value" fill="hsl(212, 100%, 62%)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Section */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="bg-card border">
            <TabsTrigger value="pending" className="gap-2">
              <Clock className="h-4 w-4" />
              Pagamentos Pendentes
            </TabsTrigger>
            <TabsTrigger value="transactions" className="gap-2">
              <CreditCard className="h-4 w-4" />
              Transações Recentes
            </TabsTrigger>
            <TabsTrigger value="invoices" className="gap-2">
              <FileText className="h-4 w-4" />
              Notas Fiscais
            </TabsTrigger>
          </TabsList>

          {/* Pending Payments Tab */}
          <TabsContent value="pending">
            <Card className="card-shadow border-0">
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <CardTitle className="text-lg font-semibold">Pagamentos Pendentes</CardTitle>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Buscar paciente..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9 w-[200px]"
                      />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-[140px]">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos</SelectItem>
                        <SelectItem value="pending">Pendente</SelectItem>
                        <SelectItem value="overdue">Em atraso</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Paciente</TableHead>
                      <TableHead>Tratamento</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>Vencimento</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPayments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-medium">{payment.patient}</TableCell>
                        <TableCell>{payment.treatment}</TableCell>
                        <TableCell className="font-semibold">R$ {payment.value.toLocaleString()}</TableCell>
                        <TableCell>{new Date(payment.dueDate).toLocaleDateString('pt-BR')}</TableCell>
                        <TableCell>
                          {payment.status === "overdue" ? (
                            <Badge variant="destructive" className="gap-1">
                              <AlertCircle className="h-3 w-3" />
                              {payment.daysOverdue} dias atraso
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="gap-1 bg-amber-100 text-amber-700 hover:bg-amber-100">
                              <Clock className="h-3 w-3" />
                              Pendente
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleSendReminder(payment.id)}
                            >
                              Lembrete
                            </Button>
                            <Button 
                              size="sm"
                              onClick={() => handleMarkAsPaid(payment.id)}
                              className="gap-1"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Recebido
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recent Transactions Tab */}
          <TabsContent value="transactions">
            <Card className="card-shadow border-0">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg font-semibold">Transações Recentes</CardTitle>
                <Button variant="outline" size="sm" onClick={() => handleExportPDF("transações")}>
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Paciente</TableHead>
                      <TableHead>Tratamento</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Método</TableHead>
                      <TableHead>Data</TableHead>
                      <TableHead className="text-right">Valor</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-medium">{transaction.patient}</TableCell>
                        <TableCell>{transaction.treatment}</TableCell>
                        <TableCell>
                          <Badge variant={transaction.type === "convenio" ? "default" : "secondary"}>
                            {transaction.type === "convenio" ? "Convênio" : "Particular"}
                          </Badge>
                        </TableCell>
                        <TableCell>{transaction.method}</TableCell>
                        <TableCell>{new Date(transaction.date).toLocaleDateString('pt-BR')}</TableCell>
                        <TableCell className="text-right font-semibold text-accent">
                          + R$ {transaction.value.toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Invoices Tab */}
          <TabsContent value="invoices">
            <Card className="card-shadow border-0">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg font-semibold">Notas Fiscais</CardTitle>
                <Button className="gap-2">
                  <FileText className="h-4 w-4" />
                  Nova Nota Fiscal
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Número</TableHead>
                      <TableHead>Paciente</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>Data Emissão</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-mono font-medium">{invoice.id}</TableCell>
                        <TableCell>{invoice.patient}</TableCell>
                        <TableCell className="font-semibold">R$ {invoice.value.toLocaleString()}</TableCell>
                        <TableCell>{new Date(invoice.date).toLocaleDateString('pt-BR')}</TableCell>
                        <TableCell>
                          {invoice.status === "emitida" && (
                            <Badge className="bg-accent/10 text-accent hover:bg-accent/20 gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              Emitida
                            </Badge>
                          )}
                          {invoice.status === "pendente" && (
                            <Badge variant="secondary" className="gap-1 bg-amber-100 text-amber-700 hover:bg-amber-100">
                              <Clock className="h-3 w-3" />
                              Pendente
                            </Badge>
                          )}
                          {invoice.status === "cancelada" && (
                            <Badge variant="destructive" className="gap-1">
                              <AlertCircle className="h-3 w-3" />
                              Cancelada
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Printer className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Financeiro;
