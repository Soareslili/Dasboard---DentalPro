import { useState } from "react";
import { Sidebar } from "../components/dashboard/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { CalendarMini } from "../components/ui/CalendarMini";
import { Progress } from "../components/ui/progress";
import { 
  Search, 
  Plus, 
  Users, 
  DollarSign, 
  Calendar as CalendarIcon, 
  Clock,
  Star,
  Award,
  Phone,
  Mail,
  Edit,
  Eye,
  TrendingUp
} from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface Dentist {
  id: number;
  name: string;
  cro: string;
  email: string;
  phone: string;
  specialties: string[];
  status: "ativo" | "inativo" | "ferias";
  commissionRate: number;
  totalRevenue: number;
  totalCommission: number;
  appointmentsCount: number;
  rating: number;
  hireDate: string;
  avatar?: string;
}

interface ScheduleItem {
  id: number;
  dentistId: number;
  dentistName: string;
  date: string;
  startTime: string;
  endTime: string;
  patientName: string;
  treatment: string;
  status: "agendado" | "confirmado" | "concluido" | "cancelado";
}

interface Commission {
  id: number;
  dentistId: number;
  dentistName: string;
  date: string;
  patientName: string;
  treatment: string;
  treatmentValue: number;
  commissionRate: number;
  commissionValue: number;
  status: "pendente" | "pago";
}

const specialtiesList = [
  "Clínico Geral",
  "Ortodontia",
  "Endodontia",
  "Periodontia",
  "Implantodontia",
  "Odontopediatria",
  "Cirurgia",
  "Estética",
  "Prótese"
];

const mockDentists: Dentist[] = [
  {
    id: 1,
    name: "Dr. Carlos Silva",
    cro: "SP-12345",
    email: "carlos.silva@clinica.com",
    phone: "(11) 99999-0001",
    specialties: ["Ortodontia", "Clínico Geral"],
    status: "ativo",
    commissionRate: 40,
    totalRevenue: 45000,
    totalCommission: 18000,
    appointmentsCount: 156,
    rating: 4.8,
    hireDate: "2021-03-15"
  },
  {
    id: 2,
    name: "Dra. Ana Oliveira",
    cro: "SP-23456",
    email: "ana.oliveira@clinica.com",
    phone: "(11) 99999-0002",
    specialties: ["Endodontia", "Periodontia"],
    status: "ativo",
    commissionRate: 35,
    totalRevenue: 38000,
    totalCommission: 13300,
    appointmentsCount: 132,
    rating: 4.9,
    hireDate: "2020-08-20"
  },
  {
    id: 3,
    name: "Dr. Pedro Santos",
    cro: "SP-34567",
    email: "pedro.santos@clinica.com",
    phone: "(11) 99999-0003",
    specialties: ["Implantodontia", "Cirurgia"],
    status: "ativo",
    commissionRate: 45,
    totalRevenue: 62000,
    totalCommission: 27900,
    appointmentsCount: 98,
    rating: 4.7,
    hireDate: "2019-11-10"
  },
  {
    id: 4,
    name: "Dra. Maria Costa",
    cro: "SP-45678",
    email: "maria.costa@clinica.com",
    phone: "(11) 99999-0004",
    specialties: ["Odontopediatria"],
    status: "ferias",
    commissionRate: 38,
    totalRevenue: 28000,
    totalCommission: 10640,
    appointmentsCount: 145,
    rating: 5.0,
    hireDate: "2022-01-05"
  },
  {
    id: 5,
    name: "Dr. Lucas Ferreira",
    cro: "SP-56789",
    email: "lucas.ferreira@clinica.com",
    phone: "(11) 99999-0005",
    specialties: ["Estética", "Prótese"],
    status: "inativo",
    commissionRate: 42,
    totalRevenue: 15000,
    totalCommission: 6300,
    appointmentsCount: 45,
    rating: 4.5,
    hireDate: "2023-06-01"
  }
];

const mockSchedule: ScheduleItem[] = [
  { id: 1, dentistId: 1, dentistName: "Dr. Carlos Silva", date: "2024-01-15", startTime: "08:00", endTime: "09:00", patientName: "João Silva", treatment: "Limpeza", status: "confirmado" },
  { id: 2, dentistId: 1, dentistName: "Dr. Carlos Silva", date: "2024-01-15", startTime: "09:30", endTime: "11:00", patientName: "Maria Santos", treatment: "Ortodontia", status: "agendado" },
  { id: 3, dentistId: 2, dentistName: "Dra. Ana Oliveira", date: "2024-01-15", startTime: "10:00", endTime: "11:30", patientName: "Pedro Costa", treatment: "Canal", status: "confirmado" },
  { id: 4, dentistId: 3, dentistName: "Dr. Pedro Santos", date: "2024-01-15", startTime: "14:00", endTime: "16:00", patientName: "Ana Oliveira", treatment: "Implante", status: "agendado" },
  { id: 5, dentistId: 2, dentistName: "Dra. Ana Oliveira", date: "2024-01-15", startTime: "14:00", endTime: "15:00", patientName: "Carlos Lima", treatment: "Periodontia", status: "concluido" },
  { id: 6, dentistId: 1, dentistName: "Dr. Carlos Silva", date: "2024-01-16", startTime: "08:00", endTime: "09:00", patientName: "Lucia Mendes", treatment: "Consulta", status: "agendado" }
];

const mockCommissions: Commission[] = [
  { id: 1, dentistId: 1, dentistName: "Dr. Carlos Silva", date: "2024-01-14", patientName: "João Silva", treatment: "Limpeza", treatmentValue: 200, commissionRate: 40, commissionValue: 80, status: "pago" },
  { id: 2, dentistId: 1, dentistName: "Dr. Carlos Silva", date: "2024-01-13", patientName: "Maria Santos", treatment: "Ortodontia - Manutenção", treatmentValue: 350, commissionRate: 40, commissionValue: 140, status: "pago" },
  { id: 3, dentistId: 2, dentistName: "Dra. Ana Oliveira", date: "2024-01-14", patientName: "Pedro Costa", treatment: "Canal", treatmentValue: 800, commissionRate: 35, commissionValue: 280, status: "pendente" },
  { id: 4, dentistId: 3, dentistName: "Dr. Pedro Santos", date: "2024-01-12", patientName: "Ana Oliveira", treatment: "Implante", treatmentValue: 3500, commissionRate: 45, commissionValue: 1575, status: "pendente" },
  { id: 5, dentistId: 2, dentistName: "Dra. Ana Oliveira", date: "2024-01-11", patientName: "Carlos Lima", treatment: "Periodontia", treatmentValue: 450, commissionRate: 35, commissionValue: 157.5, status: "pago" },
  { id: 6, dentistId: 1, dentistName: "Dr. Carlos Silva", date: "2024-01-10", patientName: "Fernanda Souza", treatment: "Clareamento", treatmentValue: 600, commissionRate: 40, commissionValue: 240, status: "pago" }
];

const Dentistas = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("todos");
  const [specialtyFilter, setSpecialtyFilter] = useState<string>("todas");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedDentist, setSelectedDentist] = useState<Dentist | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const { toast } = useToast();

  // Form state for new dentist
  const [newDentist, setNewDentist] = useState({
    name: "",
    cro: "",
    email: "",
    phone: "",
    specialties: [] as string[],
    commissionRate: 40
  });

  const filteredDentists = mockDentists.filter(dentist => {
    const matchesSearch = dentist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          dentist.cro.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "todos" || dentist.status === statusFilter;
    const matchesSpecialty = specialtyFilter === "todas" || dentist.specialties.includes(specialtyFilter);
    return matchesSearch && matchesStatus && matchesSpecialty;
  });

  const activeDentists = mockDentists.filter(d => d.status === "ativo").length;
  const totalRevenue = mockDentists.reduce((sum, d) => sum + d.totalRevenue, 0);
  const totalCommissions = mockDentists.reduce((sum, d) => sum + d.totalCommission, 0);
  const pendingCommissions = mockCommissions.filter(c => c.status === "pendente").reduce((sum, c) => sum + c.commissionValue, 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ativo":
        return <Badge className="bg-green-500/10 text-green-600 border-green-200">Ativo</Badge>;
      case "inativo":
        return <Badge variant="secondary">Inativo</Badge>;
      case "ferias":
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-200">Férias</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getScheduleStatusBadge = (status: string) => {
    switch (status) {
      case "confirmado":
        return <Badge className="bg-green-500/10 text-green-600 border-green-200">Confirmado</Badge>;
      case "agendado":
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-200">Agendado</Badge>;
      case "concluido":
        return <Badge className="bg-purple-500/10 text-purple-600 border-purple-200">Concluído</Badge>;
      case "cancelado":
        return <Badge variant="destructive">Cancelado</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleAddDentist = () => {
    if (!newDentist.name || !newDentist.cro || !newDentist.email) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Dentista cadastrado",
      description: `${newDentist.name} foi adicionado com sucesso.`
    });

    setNewDentist({
      name: "",
      cro: "",
      email: "",
      phone: "",
      specialties: [],
      commissionRate: 40
    });
    setIsAddDialogOpen(false);
  };

  const handlePayCommission = (commission: Commission) => {
    toast({
      title: "Comissão paga",
      description: `Comissão de R$ ${commission.commissionValue.toFixed(2)} marcada como paga.`
    });
  };

  const handleViewDentist = (dentist: Dentist) => {
    setSelectedDentist(dentist);
    setIsDetailDialogOpen(true);
  };

  const filteredSchedule = mockSchedule.filter(item => {
    if (!selectedDate) return true;
    return item.date === format(selectedDate, "yyyy-MM-dd");
  });

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Dentistas</h1>
          <p className="text-muted-foreground">Gerencie profissionais, agendas e comissões</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="border border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Dentistas Ativos</p>
                  <p className="text-2xl font-bold">{activeDentists}</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Faturamento Total</p>
                  <p className="text-2xl font-bold">R$ {totalRevenue.toLocaleString('pt-BR')}</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-green-500/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Comissões Pagas</p>
                  <p className="text-2xl font-bold">R$ {totalCommissions.toLocaleString('pt-BR')}</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Comissões Pendentes</p>
                  <p className="text-2xl font-bold text-orange-600">R$ {pendingCommissions.toLocaleString('pt-BR')}</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="dentistas" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="dentistas">Profissionais</TabsTrigger>
            <TabsTrigger value="agenda">Agenda</TabsTrigger>
            <TabsTrigger value="comissoes">Comissões</TabsTrigger>
          </TabsList>

          {/* Tab: Profissionais */}
          <TabsContent value="dentistas" className="space-y-4">
            {/* Filters */}
            <Card className="border border-border">
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar por nome ou CRO..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full md:w-40">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="ativo">Ativo</SelectItem>
                      <SelectItem value="inativo">Inativo</SelectItem>
                      <SelectItem value="ferias">Férias</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Especialidade" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todas">Todas</SelectItem>
                      {specialtiesList.map(spec => (
                        <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Novo Dentista
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Cadastrar Novo Dentista</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Nome Completo *</Label>
                            <Input
                              id="name"
                              value={newDentist.name}
                              onChange={(e) => setNewDentist({...newDentist, name: e.target.value})}
                              placeholder="Dr. João Silva"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cro">CRO *</Label>
                            <Input
                              id="cro"
                              value={newDentist.cro}
                              onChange={(e) => setNewDentist({...newDentist, cro: e.target.value})}
                              placeholder="SP-12345"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="email">E-mail *</Label>
                            <Input
                              id="email"
                              type="email"
                              value={newDentist.email}
                              onChange={(e) => setNewDentist({...newDentist, email: e.target.value})}
                              placeholder="email@clinica.com"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Telefone</Label>
                            <Input
                              id="phone"
                              value={newDentist.phone}
                              onChange={(e) => setNewDentist({...newDentist, phone: e.target.value})}
                              placeholder="(11) 99999-0000"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Especialidades</Label>
                          <div className="grid grid-cols-3 gap-2">
                            {specialtiesList.map(spec => (
                              <div key={spec} className="flex items-center space-x-2">
                                <Checkbox
                                  id={spec}
                                  checked={newDentist.specialties.includes(spec)}
                                  onCheckedChange={(checked) => {
                                    if (checked) {
                                      setNewDentist({...newDentist, specialties: [...newDentist.specialties, spec]});
                                    } else {
                                      setNewDentist({...newDentist, specialties: newDentist.specialties.filter(s => s !== spec)});
                                    }
                                  }}
                                />
                                <Label htmlFor={spec} className="text-sm">{spec}</Label>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="commission">Taxa de Comissão (%)</Label>
                          <Input
                            id="commission"
                            type="number"
                            min="0"
                            max="100"
                            value={newDentist.commissionRate}
                            onChange={(e) => setNewDentist({...newDentist, commissionRate: parseInt(e.target.value) || 0})}
                          />
                        </div>
                        <Button onClick={handleAddDentist} className="w-full">
                          Cadastrar Dentista
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            {/* Dentists Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDentists.map(dentist => (
                <Card key={dentist.id} className=" border border-border hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-lg font-semibold text-primary">
                            {dentist.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold">{dentist.name}</h3>
                          <p className="text-sm text-muted-foreground">{dentist.cro}</p>
                        </div>
                      </div>
                      {getStatusBadge(dentist.status)}
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1">
                        {dentist.specialties.map(spec => (
                          <Badge key={spec} variant="outline" className="text-xs">{spec}</Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        {dentist.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        {dentist.phone}
                      </div>

                      <div className="pt-2 border-t">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Avaliação</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{dentist.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Consultas</span>
                          <span className="font-medium">{dentist.appointmentsCount}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Comissão</span>
                          <span className="font-medium">{dentist.commissionRate}%</span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => handleViewDentist(dentist)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Ver
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Edit className="h-4 w-4 mr-1" />
                          Editar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Tab: Agenda */}
          <TabsContent value="agenda" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CalendarIcon className="h-5 w-5" />
                    Calendário
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CalendarMini 
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    locale={ptBR}
                    className="rounded-md border w-full"
                  />
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Agenda do Dia - {selectedDate ? format(selectedDate, "dd 'de' MMMM", { locale: ptBR }) : "Selecione uma data"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Horário</TableHead>
                          <TableHead>Dentista</TableHead>
                          <TableHead>Paciente</TableHead>
                          <TableHead>Tratamento</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredSchedule.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                              Nenhum agendamento para esta data
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredSchedule.map(item => (
                            <TableRow key={item.id}>
                              <TableCell className="font-medium">
                                {item.startTime} - {item.endTime}
                              </TableCell>
                              <TableCell>{item.dentistName}</TableCell>
                              <TableCell>{item.patientName}</TableCell>
                              <TableCell>{item.treatment}</TableCell>
                              <TableCell>{getScheduleStatusBadge(item.status)}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Availability by Dentist */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Disponibilidade por Dentista</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDentists.filter(d => d.status === "ativo").map(dentist => {
                    const dentistSchedule = mockSchedule.filter(s => s.dentistId === dentist.id);
                    const occupancy = Math.min((dentistSchedule.length / 8) * 100, 100);
                    return (
                      <div key={dentist.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{dentist.name}</span>
                          <span className="text-sm text-muted-foreground">{dentistSchedule.length} consultas</span>
                        </div>
                        <Progress value={occupancy} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Comissões */}
          <TabsContent value="comissoes" className="space-y-4">
            {/* Commission Summary by Dentist */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockDentists.filter(d => d.status === "ativo").map(dentist => {
                const dentistCommissions = mockCommissions.filter(c => c.dentistId === dentist.id);
                const totalPaid = dentistCommissions.filter(c => c.status === "pago").reduce((sum, c) => sum + c.commissionValue, 0);
                const totalPending = dentistCommissions.filter(c => c.status === "pendente").reduce((sum, c) => sum + c.commissionValue, 0);
                
                return (
                  <Card key={dentist.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Award className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{dentist.name}</h3>
                          <p className="text-sm text-muted-foreground">Taxa: {dentist.commissionRate}%</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Comissões Pagas</span>
                          <span className="font-medium text-green-600">R$ {totalPaid.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Comissões Pendentes</span>
                          <span className="font-medium text-orange-600">R$ {totalPending.toFixed(2)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Commissions Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Histórico de Comissões</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Data</TableHead>
                        <TableHead>Dentista</TableHead>
                        <TableHead>Paciente</TableHead>
                        <TableHead>Tratamento</TableHead>
                        <TableHead className="text-right">Valor</TableHead>
                        <TableHead className="text-right">Taxa</TableHead>
                        <TableHead className="text-right">Comissão</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockCommissions.map(commission => (
                        <TableRow key={commission.id}>
                          <TableCell>{format(new Date(commission.date), "dd/MM/yyyy")}</TableCell>
                          <TableCell>{commission.dentistName}</TableCell>
                          <TableCell>{commission.patientName}</TableCell>
                          <TableCell>{commission.treatment}</TableCell>
                          <TableCell className="text-right">R$ {commission.treatmentValue.toFixed(2)}</TableCell>
                          <TableCell className="text-right">{commission.commissionRate}%</TableCell>
                          <TableCell className="text-right font-medium">R$ {commission.commissionValue.toFixed(2)}</TableCell>
                          <TableCell>
                            {commission.status === "pago" ? (
                              <Badge className="bg-green-500/10 text-green-600 border-green-200">Pago</Badge>
                            ) : (
                              <Badge className="bg-orange-500/10 text-orange-600 border-orange-200">Pendente</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            {commission.status === "pendente" && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handlePayCommission(commission)}
                              >
                                Pagar
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Detail Dialog */}
        <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Detalhes do Dentista</DialogTitle>
            </DialogHeader>
            {selectedDentist && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-2xl font-semibold text-primary">
                      {selectedDentist.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedDentist.name}</h2>
                    <p className="text-muted-foreground">{selectedDentist.cro}</p>
                    {getStatusBadge(selectedDentist.status)}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">E-mail</Label>
                    <p>{selectedDentist.email}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Telefone</Label>
                    <p>{selectedDentist.phone}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Data de Contratação</Label>
                    <p>{format(new Date(selectedDentist.hireDate), "dd/MM/yyyy")}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Taxa de Comissão</Label>
                    <p>{selectedDentist.commissionRate}%</p>
                  </div>
                </div>

                <div>
                  <Label className="text-muted-foreground">Especialidades</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedDentist.specialties.map(spec => (
                      <Badge key={spec} variant="secondary">{spec}</Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{selectedDentist.appointmentsCount}</p>
                    <p className="text-sm text-muted-foreground">Consultas</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">R$ {(selectedDentist.totalRevenue / 1000).toFixed(0)}k</p>
                    <p className="text-sm text-muted-foreground">Faturamento</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">R$ {(selectedDentist.totalCommission / 1000).toFixed(0)}k</p>
                    <p className="text-sm text-muted-foreground">Comissões</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <p className="text-2xl font-bold">{selectedDentist.rating}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Avaliação</p>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default Dentistas;
