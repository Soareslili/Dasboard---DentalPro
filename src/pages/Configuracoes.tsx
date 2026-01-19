import { useState } from "react";
import {
  Settings,
  Building2,
  Clock,
  Bell,
  Palette,
  Shield,
  Users,
  CreditCard,
  Save,
  MapPin,
  Phone,
  Mail,
  Globe,
  Instagram,
  Facebook,
  Upload,
  Trash2,
  Plus,
  Check,
} from "lucide-react";
import { Sidebar } from "../components/dashboard/Sidebar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Switch } from "../components/ui/switch";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";

// Mock clinic data
const initialClinicData = {
  name: "OdontoClinic Premium",
  cnpj: "12.345.678/0001-90",
  cro: "CRO-SP 12345",
  email: "contato@odontoclinic.com.br",
  phone: "(11) 3456-7890",
  whatsapp: "(11) 98765-4321",
  website: "www.odontoclinic.com.br",
  instagram: "@odontoclinic",
  facebook: "/odontoclinic",
  address: {
    street: "Av. Paulista, 1000",
    complement: "Sala 1501",
    neighborhood: "Bela Vista",
    city: "São Paulo",
    state: "SP",
    zipCode: "01310-100",
  },
  description: "Clínica odontológica especializada em tratamentos modernos e atendimento humanizado.",
};

const initialBusinessHours = [
  { day: "Segunda-feira", open: "08:00", close: "18:00", active: true },
  { day: "Terça-feira", open: "08:00", close: "18:00", active: true },
  { day: "Quarta-feira", open: "08:00", close: "18:00", active: true },
  { day: "Quinta-feira", open: "08:00", close: "18:00", active: true },
  { day: "Sexta-feira", open: "08:00", close: "17:00", active: true },
  { day: "Sábado", open: "08:00", close: "12:00", active: true },
  { day: "Domingo", open: "", close: "", active: false },
];

const initialNotificationSettings = {
  emailNotifications: true,
  smsNotifications: true,
  whatsappNotifications: true,
  appointmentReminders: true,
  reminderHoursBefore: 24,
  birthdayMessages: true,
  marketingEmails: false,
  lowStockAlerts: true,
  financialAlerts: true,
  newPatientNotification: true,
};

const initialSystemSettings = {
  language: "pt-BR",
  timezone: "America/Sao_Paulo",
  dateFormat: "DD/MM/YYYY",
  currency: "BRL",
  appointmentDuration: 30,
  autoBackup: true,
  twoFactorAuth: false,
  sessionTimeout: 60,
};

const initialPaymentSettings = {
  acceptCash: true,
  acceptCredit: true,
  acceptDebit: true,
  acceptPix: true,
  acceptBoleto: true,
  installmentsLimit: 12,
  pixKey: "12.345.678/0001-90",
  bankName: "Banco do Brasil",
  bankAgency: "1234-5",
  bankAccount: "12345-6",
};

export default function Configuracoes() {
  const [clinicData, setClinicData] = useState(initialClinicData);
  const [businessHours, setBusinessHours] = useState(initialBusinessHours);
  const [notifications, setNotifications] = useState(initialNotificationSettings);
  const [systemSettings, setSystemSettings] = useState(initialSystemSettings);
  const [paymentSettings, setPaymentSettings] = useState(initialPaymentSettings);
  const [hasChanges, setHasChanges] = useState(false);

  const handleSave = () => {
    setHasChanges(false);
    toast.success("Configurações salvas com sucesso!");
  };

  const handleClinicChange = (field: string, value: string) => {
    setClinicData((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleAddressChange = (field: string, value: string) => {
    setClinicData((prev) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }));
    setHasChanges(true);
  };

  const handleBusinessHoursChange = (index: number, field: string, value: string | boolean) => {
    const updated = [...businessHours];
    updated[index] = { ...updated[index], [field]: value };
    setBusinessHours(updated);
    setHasChanges(true);
  };

  const handleNotificationChange = (field: string, value: boolean | number) => {
    setNotifications((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSystemChange = (field: string, value: string | boolean | number) => {
    setSystemSettings((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handlePaymentChange = (field: string, value: string | boolean | number) => {
    setPaymentSettings((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
                <Settings className="h-8 w-8 text-primary" />
                Configurações
              </h1>
              <p className="text-muted-foreground mt-1">
                Gerencie as configurações do sistema e da clínica
              </p>
            </div>
            <Button onClick={handleSave} disabled={!hasChanges} className="gap-2">
              <Save className="h-4 w-4" />
              Salvar Alterações
              {hasChanges && <Badge variant="secondary" className="ml-2">Pendente</Badge>}
            </Button>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="clinic" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="clinic" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Building2 className="h-4 w-4" />
                <span className="hidden sm:inline">Clínica</span>
              </TabsTrigger>
              <TabsTrigger value="hours" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Clock className="h-4 w-4" />
                <span className="hidden sm:inline">Horários</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Bell className="h-4 w-4" />
                <span className="hidden sm:inline">Notificações</span>
              </TabsTrigger>
              <TabsTrigger value="system" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Sistema</span>
              </TabsTrigger>
              <TabsTrigger value="payments" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <CreditCard className="h-4 w-4" />
                <span className="hidden sm:inline">Pagamentos</span>
              </TabsTrigger>
              <TabsTrigger value="team" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Equipe</span>
              </TabsTrigger>
            </TabsList>

            {/* Clinic Tab */}
            <TabsContent value="clinic" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Basic Info */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-primary" />
                      Informações Básicas
                    </CardTitle>
                    <CardDescription>Dados principais da clínica</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-center p-6 border-2 border-dashed rounded-lg bg-muted/50">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-3">
                          <Building2 className="h-12 w-12 text-primary" />
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Upload className="h-4 w-4" />
                          Upload Logo
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Nome da Clínica</Label>
                      <Input
                        value={clinicData.name}
                        onChange={(e) => handleClinicChange("name", e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>CNPJ</Label>
                        <Input
                          value={clinicData.cnpj}
                          onChange={(e) => handleClinicChange("cnpj", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>CRO</Label>
                        <Input
                          value={clinicData.cro}
                          onChange={(e) => handleClinicChange("cro", e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Descrição</Label>
                      <Textarea
                        value={clinicData.description}
                        onChange={(e) => handleClinicChange("description", e.target.value)}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Info */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Phone className="h-5 w-5 text-primary" />
                      Contato
                    </CardTitle>
                    <CardDescription>Informações de contato e redes sociais</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Email
                      </Label>
                      <Input
                        type="email"
                        value={clinicData.email}
                        onChange={(e) => handleClinicChange("email", e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          Telefone
                        </Label>
                        <Input
                          value={clinicData.phone}
                          onChange={(e) => handleClinicChange("phone", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>WhatsApp</Label>
                        <Input
                          value={clinicData.whatsapp}
                          onChange={(e) => handleClinicChange("whatsapp", e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        Website
                      </Label>
                      <Input
                        value={clinicData.website}
                        onChange={(e) => handleClinicChange("website", e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Instagram className="h-4 w-4" />
                          Instagram
                        </Label>
                        <Input
                          value={clinicData.instagram}
                          onChange={(e) => handleClinicChange("instagram", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Facebook className="h-4 w-4" />
                          Facebook
                        </Label>
                        <Input
                          value={clinicData.facebook}
                          onChange={(e) => handleClinicChange("facebook", e.target.value)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Address */}
                <Card className="md:col-span-2 border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      Endereço
                    </CardTitle>
                    <CardDescription>Localização da clínica</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Logradouro</Label>
                        <Input
                          value={clinicData.address.street}
                          onChange={(e) => handleAddressChange("street", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Complemento</Label>
                        <Input
                          value={clinicData.address.complement}
                          onChange={(e) => handleAddressChange("complement", e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label>Bairro</Label>
                        <Input
                          value={clinicData.address.neighborhood}
                          onChange={(e) => handleAddressChange("neighborhood", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Cidade</Label>
                        <Input
                          value={clinicData.address.city}
                          onChange={(e) => handleAddressChange("city", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Estado</Label>
                        <Select
                          value={clinicData.address.state}
                          onValueChange={(v) => handleAddressChange("state", v)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="SP">SP</SelectItem>
                            <SelectItem value="RJ">RJ</SelectItem>
                            <SelectItem value="MG">MG</SelectItem>
                            <SelectItem value="RS">RS</SelectItem>
                            <SelectItem value="PR">PR</SelectItem>
                            <SelectItem value="SC">SC</SelectItem>
                            <SelectItem value="BA">BA</SelectItem>
                            <SelectItem value="PE">PE</SelectItem>
                            <SelectItem value="CE">CE</SelectItem>
                            <SelectItem value="DF">DF</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>CEP</Label>
                        <Input
                          value={clinicData.address.zipCode}
                          onChange={(e) => handleAddressChange("zipCode", e.target.value)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Business Hours Tab */}
            <TabsContent value="hours" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Horário de Funcionamento
                  </CardTitle>
                  <CardDescription>Configure os horários de atendimento da clínica</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {businessHours.map((day, index) => (
                      <div
                        key={day.day}
                        className={`flex items-center gap-4 p-4 rounded-lg border ${
                          day.active ? "bg-card" : "bg-muted/50"
                        }`}
                      >
                        <div className="w-40">
                          <span className={`font-medium ${!day.active && "text-muted-foreground"}`}>
                            {day.day}
                          </span>
                        </div>
                        <Switch
                          checked={day.active}
                          onCheckedChange={(checked) =>
                            handleBusinessHoursChange(index, "active", checked)
                          }
                        />
                        {day.active ? (
                          <div className="flex items-center gap-2 flex-1">
                            <div className="flex items-center gap-2">
                              <Label className="text-sm">Abre:</Label>
                              <Input
                                type="time"
                                value={day.open}
                                onChange={(e) =>
                                  handleBusinessHoursChange(index, "open", e.target.value)
                                }
                                className="w-28"
                              />
                            </div>
                            <div className="flex items-center gap-2">
                              <Label className="text-sm">Fecha:</Label>
                              <Input
                                type="time"
                                value={day.close}
                                onChange={(e) =>
                                  handleBusinessHoursChange(index, "close", e.target.value)
                                }
                                className="w-28"
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-sm">Fechado</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-4">
                    <h4 className="font-medium">Feriados e Datas Especiais</h4>
                    <div className="flex items-center gap-4">
                      <Input type="date" className="w-40" />
                      <Input placeholder="Descrição (ex: Natal)" className="flex-1" />
                      <Button variant="outline" className="gap-2">
                        <Plus className="h-4 w-4" />
                        Adicionar
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {[
                        { date: "25/12/2024", description: "Natal" },
                        { date: "01/01/2025", description: "Ano Novo" },
                        { date: "21/04/2025", description: "Tiradentes" },
                      ].map((holiday, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-3 rounded-lg border bg-muted/30"
                        >
                          <div className="flex items-center gap-3">
                            <Badge variant="secondary">{holiday.date}</Badge>
                            <span>{holiday.description}</span>
                          </div>
                          <Button variant="ghost" size="icon" className="text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-primary" />
                      Canais de Notificação
                    </CardTitle>
                    <CardDescription>Configure como os pacientes serão notificados</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium">Notificações por Email</p>
                        <p className="text-sm text-muted-foreground">
                          Enviar emails de confirmação e lembretes
                        </p>
                      </div>
                      <Switch
                        checked={notifications.emailNotifications}
                        onCheckedChange={(v) => handleNotificationChange("emailNotifications", v)}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium">Notificações por SMS</p>
                        <p className="text-sm text-muted-foreground">
                          Enviar SMS para confirmações
                        </p>
                      </div>
                      <Switch
                        checked={notifications.smsNotifications}
                        onCheckedChange={(v) => handleNotificationChange("smsNotifications", v)}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium">Notificações por WhatsApp</p>
                        <p className="text-sm text-muted-foreground">
                          Enviar mensagens via WhatsApp
                        </p>
                      </div>
                      <Switch
                        checked={notifications.whatsappNotifications}
                        onCheckedChange={(v) => handleNotificationChange("whatsappNotifications", v)}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Lembretes Automáticos
                    </CardTitle>
                    <CardDescription>Configure os lembretes de consultas</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium">Lembrete de Consulta</p>
                        <p className="text-sm text-muted-foreground">
                          Enviar lembrete antes da consulta
                        </p>
                      </div>
                      <Switch
                        checked={notifications.appointmentReminders}
                        onCheckedChange={(v) => handleNotificationChange("appointmentReminders", v)}
                      />
                    </div>
                    {notifications.appointmentReminders && (
                      <div className="space-y-2 pl-3">
                        <Label>Horas antes da consulta</Label>
                        <Select
                          value={String(notifications.reminderHoursBefore)}
                          onValueChange={(v) =>
                            handleNotificationChange("reminderHoursBefore", parseInt(v))
                          }
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 hora</SelectItem>
                            <SelectItem value="2">2 horas</SelectItem>
                            <SelectItem value="12">12 horas</SelectItem>
                            <SelectItem value="24">24 horas</SelectItem>
                            <SelectItem value="48">48 horas</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium">Mensagens de Aniversário</p>
                        <p className="text-sm text-muted-foreground">
                          Enviar felicitações automáticas
                        </p>
                      </div>
                      <Switch
                        checked={notifications.birthdayMessages}
                        onCheckedChange={(v) => handleNotificationChange("birthdayMessages", v)}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      Alertas do Sistema
                    </CardTitle>
                    <CardDescription>Configure os alertas internos para a equipe</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                          <p className="font-medium">Alertas de Estoque Baixo</p>
                          <p className="text-sm text-muted-foreground">
                            Notificar quando materiais estiverem acabando
                          </p>
                        </div>
                        <Switch
                          checked={notifications.lowStockAlerts}
                          onCheckedChange={(v) => handleNotificationChange("lowStockAlerts", v)}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                          <p className="font-medium">Alertas Financeiros</p>
                          <p className="text-sm text-muted-foreground">
                            Notificar sobre pagamentos pendentes
                          </p>
                        </div>
                        <Switch
                          checked={notifications.financialAlerts}
                          onCheckedChange={(v) => handleNotificationChange("financialAlerts", v)}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                          <p className="font-medium">Novo Paciente Cadastrado</p>
                          <p className="text-sm text-muted-foreground">
                            Notificar quando um novo paciente for cadastrado
                          </p>
                        </div>
                        <Switch
                          checked={notifications.newPatientNotification}
                          onCheckedChange={(v) =>
                            handleNotificationChange("newPatientNotification", v)
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                          <p className="font-medium">Emails de Marketing</p>
                          <p className="text-sm text-muted-foreground">
                            Receber novidades e promoções
                          </p>
                        </div>
                        <Switch
                          checked={notifications.marketingEmails}
                          onCheckedChange={(v) => handleNotificationChange("marketingEmails", v)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* System Tab */}
            <TabsContent value="system" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="h-5 w-5 text-primary" />
                      Preferências Regionais
                    </CardTitle>
                    <CardDescription>Configure idioma, data e moeda</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Idioma</Label>
                      <Select
                        value={systemSettings.language}
                        onValueChange={(v) => handleSystemChange("language", v)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                          <SelectItem value="en-US">English (US)</SelectItem>
                          <SelectItem value="es">Español</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Fuso Horário</Label>
                      <Select
                        value={systemSettings.timezone}
                        onValueChange={(v) => handleSystemChange("timezone", v)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="America/Sao_Paulo">
                            Brasília (GMT-3)
                          </SelectItem>
                          <SelectItem value="America/Manaus">Manaus (GMT-4)</SelectItem>
                          <SelectItem value="America/Rio_Branco">
                            Rio Branco (GMT-5)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Formato de Data</Label>
                      <Select
                        value={systemSettings.dateFormat}
                        onValueChange={(v) => handleSystemChange("dateFormat", v)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                          <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                          <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Moeda</Label>
                      <Select
                        value={systemSettings.currency}
                        onValueChange={(v) => handleSystemChange("currency", v)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="BRL">Real (R$)</SelectItem>
                          <SelectItem value="USD">Dólar (US$)</SelectItem>
                          <SelectItem value="EUR">Euro (€)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      Segurança
                    </CardTitle>
                    <CardDescription>Configure as opções de segurança</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium">Autenticação em 2 Fatores</p>
                        <p className="text-sm text-muted-foreground">
                          Adicionar camada extra de segurança
                        </p>
                      </div>
                      <Switch
                        checked={systemSettings.twoFactorAuth}
                        onCheckedChange={(v) => handleSystemChange("twoFactorAuth", v)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tempo de Sessão (minutos)</Label>
                      <Select
                        value={String(systemSettings.sessionTimeout)}
                        onValueChange={(v) =>
                          handleSystemChange("sessionTimeout", parseInt(v))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutos</SelectItem>
                          <SelectItem value="30">30 minutos</SelectItem>
                          <SelectItem value="60">1 hora</SelectItem>
                          <SelectItem value="120">2 horas</SelectItem>
                          <SelectItem value="480">8 horas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <p className="font-medium">Backup Automático</p>
                        <p className="text-sm text-muted-foreground">
                          Realizar backup diário dos dados
                        </p>
                      </div>
                      <Switch
                        checked={systemSettings.autoBackup}
                        onCheckedChange={(v) => handleSystemChange("autoBackup", v)}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Configurações de Agenda
                    </CardTitle>
                    <CardDescription>Configure o comportamento padrão da agenda</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Duração Padrão da Consulta (minutos)</Label>
                        <Select
                          value={String(systemSettings.appointmentDuration)}
                          onValueChange={(v) =>
                            handleSystemChange("appointmentDuration", parseInt(v))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="15">15 minutos</SelectItem>
                            <SelectItem value="30">30 minutos</SelectItem>
                            <SelectItem value="45">45 minutos</SelectItem>
                            <SelectItem value="60">1 hora</SelectItem>
                            <SelectItem value="90">1h30</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Payments Tab */}
            <TabsContent value="payments" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-primary" />
                      Formas de Pagamento
                    </CardTitle>
                    <CardDescription>Configure as formas de pagamento aceitas</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">💵</span>
                        <span className="font-medium">Dinheiro</span>
                      </div>
                      <Switch
                        checked={paymentSettings.acceptCash}
                        onCheckedChange={(v) => handlePaymentChange("acceptCash", v)}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">💳</span>
                        <span className="font-medium">Cartão de Crédito</span>
                      </div>
                      <Switch
                        checked={paymentSettings.acceptCredit}
                        onCheckedChange={(v) => handlePaymentChange("acceptCredit", v)}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">💳</span>
                        <span className="font-medium">Cartão de Débito</span>
                      </div>
                      <Switch
                        checked={paymentSettings.acceptDebit}
                        onCheckedChange={(v) => handlePaymentChange("acceptDebit", v)}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">📱</span>
                        <span className="font-medium">PIX</span>
                      </div>
                      <Switch
                        checked={paymentSettings.acceptPix}
                        onCheckedChange={(v) => handlePaymentChange("acceptPix", v)}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">📄</span>
                        <span className="font-medium">Boleto</span>
                      </div>
                      <Switch
                        checked={paymentSettings.acceptBoleto}
                        onCheckedChange={(v) => handlePaymentChange("acceptBoleto", v)}
                      />
                    </div>
                    {paymentSettings.acceptCredit && (
                      <div className="space-y-2 pt-2">
                        <Label>Limite de Parcelas</Label>
                        <Select
                          value={String(paymentSettings.installmentsLimit)}
                          onValueChange={(v) =>
                            handlePaymentChange("installmentsLimit", parseInt(v))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">À vista</SelectItem>
                            <SelectItem value="3">Até 3x</SelectItem>
                            <SelectItem value="6">Até 6x</SelectItem>
                            <SelectItem value="10">Até 10x</SelectItem>
                            <SelectItem value="12">Até 12x</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-primary" />
                      Dados Bancários
                    </CardTitle>
                    <CardDescription>Informações para recebimentos</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Chave PIX (CNPJ)</Label>
                      <Input
                        value={paymentSettings.pixKey}
                        onChange={(e) => handlePaymentChange("pixKey", e.target.value)}
                      />
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <Label>Banco</Label>
                      <Input
                        value={paymentSettings.bankName}
                        onChange={(e) => handlePaymentChange("bankName", e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Agência</Label>
                        <Input
                          value={paymentSettings.bankAgency}
                          onChange={(e) => handlePaymentChange("bankAgency", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Conta</Label>
                        <Input
                          value={paymentSettings.bankAccount}
                          onChange={(e) => handlePaymentChange("bankAccount", e.target.value)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Team Tab */}
            <TabsContent value="team" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        Usuários do Sistema
                      </CardTitle>
                      <CardDescription>Gerencie os acessos ao sistema</CardDescription>
                    </div>
                    <Button className="gap-2">
                      <Plus className="h-4 w-4" />
                      Adicionar Usuário
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Dr. Carlos Silva",
                        email: "carlos@odontoclinic.com.br",
                        role: "Administrador",
                        status: "Ativo",
                        lastAccess: "Hoje, 10:35",
                      },
                      {
                        name: "Dra. Ana Santos",
                        email: "ana@odontoclinic.com.br",
                        role: "Dentista",
                        status: "Ativo",
                        lastAccess: "Hoje, 09:15",
                      },
                      {
                        name: "Maria Oliveira",
                        email: "maria@odontoclinic.com.br",
                        role: "Recepcionista",
                        status: "Ativo",
                        lastAccess: "Ontem, 18:00",
                      },
                      {
                        name: "José Santos",
                        email: "jose@odontoclinic.com.br",
                        role: "Auxiliar",
                        status: "Inativo",
                        lastAccess: "15/12/2024",
                      },
                    ].map((user, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 rounded-lg border"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-medium">
                              {user.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge
                            variant={user.role === "Administrador" ? "default" : "secondary"}
                          >
                            {user.role}
                          </Badge>
                          <Badge
                            variant={user.status === "Ativo" ? "default" : "outline"}
                            className={
                              user.status === "Ativo"
                                ? "bg-green-500/10 text-green-600 border-green-200"
                                : ""
                            }
                          >
                            {user.status}
                          </Badge>
                          <span className="text-sm text-muted-foreground hidden md:block">
                            Último acesso: {user.lastAccess}
                          </span>
                          <Button variant="ghost" size="sm">
                            Editar
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Perfis de Acesso
                  </CardTitle>
                  <CardDescription>Configure as permissões de cada perfil</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        role: "Administrador",
                        description: "Acesso total ao sistema",
                        permissions: ["Tudo"],
                      },
                      {
                        role: "Dentista",
                        description: "Gerencia consultas e pacientes",
                        permissions: ["Agenda", "Pacientes", "Tratamentos"],
                      },
                      {
                        role: "Recepcionista",
                        description: "Atendimento e agendamento",
                        permissions: ["Agenda", "Pacientes", "Financeiro"],
                      },
                      {
                        role: "Auxiliar",
                        description: "Apoio operacional",
                        permissions: ["Agenda", "Estoque"],
                      },
                    ].map((profile, i) => (
                      <Card key={i} className="border-2">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">{profile.role}</CardTitle>
                          <CardDescription>{profile.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {profile.permissions.map((perm, j) => (
                              <div key={j} className="flex items-center gap-2 text-sm">
                                <Check className="h-4 w-4 text-green-500" />
                                <span>{perm}</span>
                              </div>
                            ))}
                          </div>
                          <Button variant="outline" size="sm" className="w-full mt-4">
                            Editar Permissões
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}