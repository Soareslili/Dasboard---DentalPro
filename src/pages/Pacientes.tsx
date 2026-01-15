import { useState } from "react";
import { Sidebar } from "../components/dashboard/Sidebar";
import { PatientsList } from "../components/patients/PatientsList";
import { PatientDetail } from "../components/patients/PatientDetail";
import { PatientFormDialog } from "../components/patients/PatientFormDialog";
import { Search, Bell, Plus, Filter } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  birthDate: string;
  address: string;
  insurancePlan: string;
  photo?: string;
  status: "in_treatment" | "finished" | "review";
  createdAt: string;
  treatments: Treatment[];
  documents: Document[];
  appointments: Appointment[];
}

export interface Treatment {
  id: number;
  name: string;
  description: string;
  date: string;
  dentist: string;
  status: "completed" | "in_progress" | "scheduled";
  notes?: string;
}

export interface Document {
  id: number;
  name: string;
  type: "exam" | "xray" | "report" | "other";
  uploadDate: string;
  fileUrl?: string;
}

export interface Appointment {
  id: number;
  date: string;
  time: string;
  dentist: string;
  treatment: string;
  status: "confirmed" | "pending" | "completed" | "cancelled";
}

const mockPatients: Patient[] = [
  {
    id: 1,
    name: "Maria Silva Santos",
    email: "maria.silva@email.com",
    phone: "(11) 99999-1234",
    cpf: "123.456.789-00",
    birthDate: "1985-03-15",
    address: "Rua das Flores, 123 - São Paulo, SP",
    insurancePlan: "Amil Dental Premium",
    status: "in_treatment",
    createdAt: "2023-01-15",
    treatments: [
      { id: 1, name: "Limpeza Dental", description: "Limpeza completa com polimento", date: "2024-12-18", dentist: "Dr. Carlos Silva", status: "completed", notes: "Paciente com boa higiene bucal" },
      { id: 2, name: "Canal - Dente 36", description: "Tratamento endodôntico", date: "2024-11-20", dentist: "Dra. Ana Santos", status: "completed" },
      { id: 3, name: "Restauração", description: "Restauração em resina - Dente 15", date: "2024-12-20", dentist: "Dr. Carlos Silva", status: "scheduled" },
    ],
    documents: [
      { id: 1, name: "Radiografia Panorâmica", type: "xray", uploadDate: "2024-12-01" },
      { id: 2, name: "Tomografia Cone Beam", type: "exam", uploadDate: "2024-11-15" },
      { id: 3, name: "Relatório de Avaliação", type: "report", uploadDate: "2024-12-10" },
    ],
    appointments: [
      { id: 1, date: "2024-12-20", time: "14:00", dentist: "Dr. Carlos Silva", treatment: "Restauração", status: "confirmed" },
      { id: 2, date: "2025-01-10", time: "10:00", dentist: "Dr. Carlos Silva", treatment: "Revisão", status: "pending" },
    ],
  },
  {
    id: 2,
    name: "João Pedro Oliveira",
    email: "joao.oliveira@email.com",
    phone: "(11) 98888-5678",
    cpf: "987.654.321-00",
    birthDate: "1990-07-22",
    address: "Av. Paulista, 1000 - São Paulo, SP",
    insurancePlan: "Particular",
    status: "finished",
    createdAt: "2022-06-10",
    treatments: [
      { id: 1, name: "Implante Dentário", description: "Implante unitário - região 46", date: "2024-10-15", dentist: "Dr. Pedro Costa", status: "completed" },
      { id: 2, name: "Prótese sobre Implante", description: "Coroa metalo-cerâmica", date: "2024-11-30", dentist: "Dr. Pedro Costa", status: "completed" },
    ],
    documents: [
      { id: 1, name: "Tomografia para Implante", type: "exam", uploadDate: "2024-09-20" },
      { id: 2, name: "Radiografia Periapical", type: "xray", uploadDate: "2024-10-15" },
    ],
    appointments: [],
  },
  {
    id: 3,
    name: "Ana Carolina Ferreira",
    email: "ana.ferreira@email.com",
    phone: "(11) 97777-9012",
    cpf: "456.789.123-00",
    birthDate: "1978-11-08",
    address: "Rua Augusta, 500 - São Paulo, SP",
    insurancePlan: "Bradesco Dental",
    status: "review",
    createdAt: "2021-03-20",
    treatments: [
      { id: 1, name: "Ortodontia", description: "Aparelho fixo metálico", date: "2022-01-10", dentist: "Dra. Ana Santos", status: "in_progress" },
    ],
    documents: [
      { id: 1, name: "Documentação Ortodôntica", type: "exam", uploadDate: "2021-12-15" },
      { id: 2, name: "Radiografia Lateral", type: "xray", uploadDate: "2021-12-15" },
    ],
    appointments: [
      { id: 1, date: "2024-12-22", time: "16:00", dentist: "Dra. Ana Santos", treatment: "Manutenção Ortodôntica", status: "confirmed" },
    ],
  },
  {
    id: 4,
    name: "Pedro Henrique Lima",
    email: "pedro.lima@email.com",
    phone: "(11) 96666-3456",
    cpf: "789.123.456-00",
    birthDate: "1995-05-30",
    address: "Rua Oscar Freire, 200 - São Paulo, SP",
    insurancePlan: "SulAmérica Odonto",
    status: "in_treatment",
    createdAt: "2024-08-05",
    treatments: [
      { id: 1, name: "Clareamento Dental", description: "Clareamento a laser em consultório", date: "2024-12-10", dentist: "Dra. Lucia Lima", status: "completed" },
      { id: 2, name: "Facetas de Porcelana", description: "Facetas nos dentes anteriores superiores", date: "2024-12-28", dentist: "Dra. Lucia Lima", status: "scheduled" },
    ],
    documents: [
      { id: 1, name: "Fotos Iniciais", type: "other", uploadDate: "2024-11-20" },
      { id: 2, name: "Projeto Digital do Sorriso", type: "report", uploadDate: "2024-12-01" },
    ],
    appointments: [
      { id: 1, date: "2024-12-28", time: "09:00", dentist: "Dra. Lucia Lima", treatment: "Facetas de Porcelana", status: "confirmed" },
    ],
  },
  {
    id: 5,
    name: "Lucia Mendes Costa",
    email: "lucia.costa@email.com",
    phone: "(11) 95555-7890",
    cpf: "321.654.987-00",
    birthDate: "1982-09-12",
    address: "Al. Santos, 800 - São Paulo, SP",
    insurancePlan: "Unimed Dental",
    status: "in_treatment",
    createdAt: "2024-02-18",
    treatments: [
      { id: 1, name: "Extração do Siso", description: "Extração dos 4 sisos inclusos", date: "2024-11-05", dentist: "Dr. Pedro Costa", status: "completed" },
      { id: 2, name: "Revisão Pós-Operatória", description: "Acompanhamento da cicatrização", date: "2024-11-15", dentist: "Dr. Pedro Costa", status: "completed" },
    ],
    documents: [
      { id: 1, name: "Panorâmica Pré-Cirúrgica", type: "xray", uploadDate: "2024-10-20" },
      { id: 2, name: "Exames de Sangue", type: "exam", uploadDate: "2024-10-25" },
    ],
    appointments: [
      { id: 1, date: "2025-02-15", time: "11:00", dentist: "Dr. Carlos Silva", treatment: "Limpeza Semestral", status: "pending" },
    ],
  },
];

const Pacientes = () => {
  
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);

  const filteredPatients = mockPatients.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.cpf.includes(searchTerm) ||
    patient.phone.includes(searchTerm)
  );

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
              Pacientes
            </h1>
            <p className="text-muted-foreground mt-1">
              Gerencie o cadastro e histórico dos seus pacientes
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar por nome, CPF ou telefone..." 
                className="pl-10 w-80 bg-card"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <Button className="gap-2" onClick={() => setIsFormOpen(true)}>
              <Plus className="h-4 w-4" />
              Novo Paciente
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
          {/* Patients List */}
          <div className="lg:col-span-1 border border-border">
            <PatientsList
              patients={filteredPatients}
              selectedPatient={selectedPatient}
              onSelectPatient={setSelectedPatient}
            />
          </div>

          {/* Patient Detail */}
          <div className="lg:col-span-2 border border-border">
            {selectedPatient ? (
              <PatientDetail patient={selectedPatient} />
            ) : (
              <div className="h-full flex items-center justify-center bg-card rounded-xl border border-border p-12">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                    <Search className="h-10 w-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Selecione um Paciente
                  </h3>
                  <p className="text-muted-foreground max-w-sm">
                    Clique em um paciente da lista ao lado para visualizar seus detalhes, histórico e documentos.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Patient Form Dialog */}
        <PatientFormDialog open={isFormOpen} onOpenChange={setIsFormOpen} />
      </main>

      {/* Floating Action Button */}
      <Button
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg lg:hidden"
        size="icon"
        onClick={() => setIsFormOpen(true)}
      >
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  );
};

export default Pacientes;
