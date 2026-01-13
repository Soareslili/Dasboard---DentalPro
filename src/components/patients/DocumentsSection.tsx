import type { Document } from "../../pages/Pacientes";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { cn } from "../../lib/utils";
import { 
  FileText, 
  Image, 
  FileSpreadsheet, 
  Upload, 
  Download, 
  Eye,
  MoreVertical,
  File
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import { useState } from "react";
import { useToast } from "../../hooks/use-toast";

interface DocumentsSectionProps {
  documents: Document[];
}

const typeConfig = {
  exam: { label: "Exame", icon: FileSpreadsheet, color: "text-primary" },
  xray: { label: "Raio-X", icon: Image, color: "text-clinical-success" },
  report: { label: "Relatório", icon: FileText, color: "text-clinical-warning" },
  other: { label: "Outro", icon: File, color: "text-muted-foreground" },
};

export const DocumentsSection = ({ documents }: DocumentsSectionProps) => {
  const { toast } = useToast();
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    toast({
      title: "Upload iniciado",
      description: "Os arquivos estão sendo processados...",
    });
  };

  const handleUploadClick = () => {
    toast({
      title: "Selecionar arquivos",
      description: "Funcionalidade de upload em desenvolvimento.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Documentos e Exames</h3>
          <p className="text-sm text-muted-foreground">Radiografias, exames e documentos do paciente</p>
        </div>
        <Button className="gap-2" onClick={handleUploadClick}>
          <Upload className="h-4 w-4" />
          Upload
        </Button>
      </div>

      {/* Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "border-2 border-dashed rounded-xl p-8 text-center transition-all",
          isDragging 
            ? "border-primary bg-primary/5" 
            : "border-border hover:border-primary/50"
        )}
      >
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <Upload className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="font-medium text-foreground mb-1">
          Arraste e solte arquivos aqui
        </p>
        <p className="text-sm text-muted-foreground">
          ou clique para selecionar (PDF, JPEG, PNG até 10MB)
        </p>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {documents.map((doc) => {
          const config = typeConfig[doc.type];
          const DocIcon = config.icon;

          return (
            <div
              key={doc.id}
              className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:shadow-md transition-shadow"
            >
              <div className={cn(
                "w-12 h-12 rounded-lg flex items-center justify-center bg-muted/50"
              )}>
                <DocIcon className={cn("h-6 w-6", config.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground truncate">{doc.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className="text-xs">
                    {config.label}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(doc.uploadDate).toLocaleDateString("pt-BR")}
                  </span>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className="gap-2">
                    <Eye className="h-4 w-4" />
                    Visualizar
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2">
                    <Download className="h-4 w-4" />
                    Download
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        })}
      </div>

      {documents.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <FileText className="h-8 w-8 text-muted-foreground" />
          </div>
          <h4 className="font-semibold text-foreground mb-2">Nenhum documento</h4>
          <p className="text-sm text-muted-foreground">
            Faça upload de exames e documentos do paciente.
          </p>
        </div>
      )}
    </div>
  );
};