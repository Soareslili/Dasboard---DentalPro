import { useState } from "react";
import { Sidebar } from "../components/dashboard/Sidebar";
import { Search, Bell, Plus, Filter, Calendar as CalendarIcon, Clock, User, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Calendar } from "../components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { useToast } from "../hooks/use-toast";
import { format, addDays, startOfWeek, isSameDay } from "date-fns";
import { ptBR } from "date-fns/locale";




const shortPtBr = {
  ...ptBR,
  localize: {
    ...ptBR.localize,
    day: (n: number) => ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"][n],
  },
};
interface Appointment {
  id: number;
  patientName: string;
  patientPhoto?: string;
  dentist: string;
  treatment: string;
  date: Date;
  time: string;
  duration: number;
  status: "confirmed" | "pending" | "completed" | "cancelled";
  notes?: string;
  insurancePlan?: string;
}

const mockAppointments: Appointment[] = [
  {
    id: 1,
    patientName: "Maria Silva Santos",
    dentist: "Dr. Carlos Silva",
    treatment: "Restauração",
    date: new Date(),
    time: "08:00",
    duration: 60,
    status: "confirmed",
    insurancePlan: "Amil Dental Premium",
    notes: "Restauração em resina - Dente 15"
  },
  {
    id: 2,
    patientName: "João Pedro Oliveira",
    dentist: "Dra. Ana Santos",
    treatment: "Limpeza Dental",
    date: new Date(),
    time: "09:30",
    duration: 45,
    status: "pending",
    insurancePlan: "Particular"
  },
  {
    id: 3,
    patientName: "Ana Carolina Ferreira",
    dentist: "Dra. Ana Santos",
    treatment: "Manutenção Ortodôntica",
    date: new Date(),
    time: "10:30",
    duration: 30,
    status: "confirmed",
    insurancePlan: "Bradesco Dental"
  },
  {
    id: 4,
    patientName: "Pedro Henrique Lima",
    dentist: "Dra. Lucia Lima",
    treatment: "Facetas de Porcelana",
    date: new Date(),
    time: "14:00",
    duration: 120,
    status: "confirmed",
    insurancePlan: "SulAmérica Odonto"
  },
  {
    id: 5,
    patientName: "Lucia Mendes Costa",
    dentist: "Dr. Pedro Costa",
    treatment: "Consulta de Avaliação",
    date: new Date(),
    time: "16:00",
    duration: 45,
    status: "cancelled",
    insurancePlan: "Unimed Dental",
    notes: "Paciente cancelou por motivo pessoal"
  },
  {
    id: 6,
    patientName: "Roberto Almeida",
    dentist: "Dr. Carlos Silva",
    treatment: "Canal - Dente 46",
    date: addDays(new Date(), 1),
    time: "09:00",
    duration: 90,
    status: "confirmed",
    insurancePlan: "Particular"
  },
  {
    id: 7,
    patientName: "Fernanda Costa",
    dentist: "Dra. Lucia Lima",
    treatment: "Clareamento Dental",
    date: addDays(new Date(), 1),
    time: "14:00",
    duration: 60,
    status: "pending",
    insurancePlan: "Amil Dental Premium"
  },
  {
    id: 8,
    patientName: "Carlos Eduardo",
    dentist: "Dr. Pedro Costa",
    treatment: "Extração",
    date: addDays(new Date(), 2),
    time: "10:00",
    duration: 45,
    status: "confirmed",
    insurancePlan: "Bradesco Dental"
  },
];

const dentists = [
  "Dr. Carlos Silva",
  "Dra. Ana Santos",
  "Dr. Pedro Costa",
  "Dra. Lucia Lima"
];

const treatments = [
  "Limpeza Dental",
  "Restauração",
  "Canal",
  "Clareamento",
  "Extração",
  "Implante",
  "Ortodontia",
  "Facetas",
  "Consulta de Avaliação"
];

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30"
];

const getStatusBadge = (status: Appointment["status"]) => {
  const styles = {
    confirmed: "bg-success/10 text-success border-success/20",
    pending: "bg-warning/10 text-warning border-warning/20",
    completed: "bg-primary/10 text-primary border-primary/20",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20"
  };
  const labels = {
    confirmed: "Confirmada",
    pending: "Pendente",
    completed: "Realizada",
    cancelled: "Cancelada"
  };
  return <Badge variant="outline" className={styles[status]}>{labels[status]}</Badge>;
};

const Consultas = () => {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [filterDentist, setFilterDentist] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"day" | "week">("day");

  // Form states
  const [newAppointment, setNewAppointment] = useState({
    patientName: "",
    dentist: "",
    treatment: "",
    date: new Date(),
    time: "",
    duration: 45,
    notes: ""
  });

  const filteredAppointments = mockAppointments.filter((apt) => {
    const matchesDate = viewMode === "day"
      ? isSameDay(apt.date, selectedDate)
      : apt.date >= startOfWeek(selectedDate) && apt.date <= addDays(startOfWeek(selectedDate), 6);
    const matchesDentist = filterDentist === "all" || apt.dentist === filterDentist;
    const matchesStatus = filterStatus === "all" || apt.status === filterStatus;
    const matchesSearch = apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.treatment.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDate && matchesDentist && matchesStatus && matchesSearch;
  });

  const appointmentsByTime = filteredAppointments.sort((a, b) => a.time.localeCompare(b.time));

  const todayStats = {
    total: mockAppointments.filter(apt => isSameDay(apt.date, new Date())).length,
    confirmed: mockAppointments.filter(apt => isSameDay(apt.date, new Date()) && apt.status === "confirmed").length,
    pending: mockAppointments.filter(apt => isSameDay(apt.date, new Date()) && apt.status === "pending").length,
    cancelled: mockAppointments.filter(apt => isSameDay(apt.date, new Date()) && apt.status === "cancelled").length,
  };

  const handleCreateAppointment = () => {
    if (!newAppointment.patientName || !newAppointment.dentist || !newAppointment.treatment || !newAppointment.time) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Consulta agendada!",
      description: `Consulta para ${newAppointment.patientName} agendada com sucesso.`,
    });
    setIsDialogOpen(false);
    setNewAppointment({
      patientName: "",
      dentist: "",
      treatment: "",
      date: new Date(),
      time: "",
      duration: 45,
      notes: ""
    });
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
              Consultas
            </h1>
            <p className="text-muted-foreground mt-1">
              Gerencie a agenda e agendamentos da clínica
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar paciente ou tratamento..."
                className="pl-10 w-80 bg-card"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Nova Consulta
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>Agendar Nova Consulta</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="patient">Paciente *</Label>
                    <Input
                      id="patient"
                      placeholder="Nome do paciente"
                      value={newAppointment.patientName}
                      onChange={(e) => setNewAppointment({ ...newAppointment, patientName: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="dentist">Dentista *</Label>
                      <Select
                        value={newAppointment.dentist}
                        onValueChange={(value) => setNewAppointment({ ...newAppointment, dentist: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          {dentists.map((d) => (
                            <SelectItem key={d} value={d}>{d}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="treatment">Tratamento *</Label>
                      <Select
                        value={newAppointment.treatment}
                        onValueChange={(value) => setNewAppointment({ ...newAppointment, treatment: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          {treatments.map((t) => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label>Data *</Label>
                      <Button
                        variant="outline"
                        className="justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(newAppointment.date, "dd/MM/yyyy")}
                      </Button>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="time">Horário *</Label>
                      <Select
                        value={newAppointment.time}
                        onValueChange={(value) => setNewAppointment({ ...newAppointment, time: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((t) => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="duration">Duração (minutos)</Label>
                    <Select
                      value={newAppointment.duration.toString()}
                      onValueChange={(value) => setNewAppointment({ ...newAppointment, duration: parseInt(value) })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 minutos</SelectItem>
                        <SelectItem value="45">45 minutos</SelectItem>
                        <SelectItem value="60">1 hora</SelectItem>
                        <SelectItem value="90">1h 30min</SelectItem>
                        <SelectItem value="120">2 horas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="notes">Observações</Label>
                    <Textarea
                      id="notes"
                      placeholder="Notas adicionais..."
                      value={newAppointment.notes}
                      onChange={(e) => setNewAppointment({ ...newAppointment, notes: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleCreateAppointment}>
                    Agendar Consulta
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <CalendarIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{todayStats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Hoje</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{todayStats.confirmed}</p>
                  <p className="text-sm text-muted-foreground">Confirmadas</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{todayStats.pending}</p>
                  <p className="text-sm text-muted-foreground">Pendentes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{todayStats.cancelled}</p>
                  <p className="text-sm text-muted-foreground">Canceladas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Calendar Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="bg-card border-border w-full">
             <CardContent className="p-4 w-full overflow-hidden">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  locale={shortPtBr}
                  className="w-full"
                />
              </CardContent>
            </Card>

            {/* Filters */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Dentista</Label>
                  <Select value={filterDentist} onValueChange={setFilterDentist}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      {dentists.map((d) => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Status</Label>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="confirmed">Confirmada</SelectItem>
                      <SelectItem value="pending">Pendente</SelectItem>
                      <SelectItem value="completed">Realizada</SelectItem>
                      <SelectItem value="cancelled">Cancelada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Appointments List */}
          <div className="lg:col-span-3">
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedDate(addDays(selectedDate, -1))}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <CardTitle className="text-lg">
                    {format(selectedDate, "EEEE, dd 'de' MMMM", { locale: ptBR })}
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedDate(addDays(selectedDate, 1))}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "day" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("day")}
                  >
                    Dia
                  </Button>
                  <Button
                    variant={viewMode === "week" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("week")}
                  >
                    Semana
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {appointmentsByTime.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                      <CalendarIcon className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">Nenhuma consulta</h3>
                    <p className="text-muted-foreground text-sm">
                      Não há consultas agendadas para esta data.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {appointmentsByTime.map((apt) => (
                      <div
                        key={apt.id}
                        className={`p-4 rounded-xl border transition-all hover:shadow-md cursor-pointer ${apt.status === "cancelled"
                          ? "bg-muted/50 border-border opacity-60"
                          : "bg-background border-border hover:border-primary/30"
                          }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className="text-center min-w-[60px]">
                              <p className="text-lg font-bold text-foreground">{apt.time}</p>
                              <p className="text-xs text-muted-foreground">{apt.duration} min</p>
                            </div>
                            <div className="w-1 h-14 rounded-full bg-primary" />
                            <div>
                              <h4 className="font-semibold text-foreground">{apt.patientName}</h4>
                              <p className="text-sm text-muted-foreground">{apt.treatment}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <User className="h-3 w-3 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">{apt.dentist}</span>
                                {apt.insurancePlan && (
                                  <>
                                    <span className="text-muted-foreground">•</span>
                                    <span className="text-xs text-muted-foreground">{apt.insurancePlan}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            {getStatusBadge(apt.status)}
                            {apt.status === "pending" && (
                              <Button size="sm" variant="outline" className="text-xs h-7">
                                Confirmar
                              </Button>
                            )}
                          </div>
                        </div>
                        {apt.notes && (
                          <p className="mt-3 text-sm text-muted-foreground pl-[76px] border-t border-border pt-3">
                            {apt.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <Button
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg lg:hidden"
        size="icon"
        onClick={() => setIsDialogOpen(true)}
      >
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  );
};

export default Consultas;
