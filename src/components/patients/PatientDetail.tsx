import type { Patient } from "../../pages/Pacientes";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { cn } from "../../lib/utils";
import { 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard, 
  Calendar,
  FileText,
  ClipboardList,
  Edit,
  Printer,
  User
} from "lucide-react";
import { TreatmentTimeline } from "./TreatmentTimeline";
import { DocumentsSection } from "./DocumentsSection";
import { AppointmentsSection } from "./AppointmentsSection";
import { TreatmentPlanGenerator } from "./TreatmentPlanGenerator";

interface PatientDetailProps {
  patient: Patient;
}

const statusConfig = {
  in_treatment: { label: "Em Tratamento", className: "bg-primary text-primary-foreground" },
  finished: { label: "Finalizado", className: "bg-clinical-success text-accent-foreground" },
  review: { label: "Revisão", className: "bg-clinical-warning text-foreground" },
};

export const PatientDetail = ({ patient }: PatientDetailProps) => {
  const age = new Date().getFullYear() - new Date(patient.birthDate).getFullYear();

  return (
    <Card className="card-shadow h-[calc(100vh-200px)] overflow-hidden">
      <CardHeader className="border-b border-border pb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                {patient.name.split(" ").slice(0, 2).map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-foreground">{patient.name}</h2>
                <Badge className={cn(statusConfig[patient.status].className)}>
                  {statusConfig[patient.status].label}
                </Badge>
              </div>
              <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                <span className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {age} anos
                </span>
                <span className="flex items-center gap-1">
                  <CreditCard className="h-4 w-4" />
                  {patient.insurancePlan}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5" />
                  {patient.phone}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" />
                  {patient.email}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Edit className="h-4 w-4" />
              Editar
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Printer className="h-4 w-4" />
              Imprimir
            </Button>
          </div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">CPF</p>
            <p className="font-medium text-foreground">{patient.cpf}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">Data de Nascimento</p>
            <p className="font-medium text-foreground">
              {new Date(patient.birthDate).toLocaleDateString("pt-BR")}
            </p>
          </div>
          <div className="p-3 rounded-lg bg-muted/50 lg:col-span-2">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              Endereço
            </p>
            <p className="font-medium text-foreground truncate">{patient.address}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <Tabs defaultValue="timeline" className="w-full">
          <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent px-6 pt-2">
            <TabsTrigger value="timeline" className="gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
              <ClipboardList className="h-4 w-4" />
              Histórico
            </TabsTrigger>
            <TabsTrigger value="documents" className="gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
              <FileText className="h-4 w-4" />
              Documentos
            </TabsTrigger>
            <TabsTrigger value="appointments" className="gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
              <Calendar className="h-4 w-4" />
              Consultas
            </TabsTrigger>
            <TabsTrigger value="plan" className="gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
              <FileText className="h-4 w-4" />
              Plano de Tratamento
            </TabsTrigger>
          </TabsList>

          <div className="p-6 h-[calc(100vh-520px)] overflow-auto">
            <TabsContent value="timeline" className="mt-0">
              <TreatmentTimeline treatments={patient.treatments} />
            </TabsContent>
            <TabsContent value="documents" className="mt-0">
              <DocumentsSection documents={patient.documents} />
            </TabsContent>
            <TabsContent value="appointments" className="mt-0">
              <AppointmentsSection appointments={patient.appointments} />
            </TabsContent>
            <TabsContent value="plan" className="mt-0">
              <TreatmentPlanGenerator patient={patient} />
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
};
