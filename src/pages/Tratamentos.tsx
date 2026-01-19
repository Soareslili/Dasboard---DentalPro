import { useState } from "react";
import { Sidebar } from "../components/dashboard/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  Search, 
  Plus, 
  Clock, 
  DollarSign, 
  Stethoscope,
  Edit,
  Trash2,
  Filter,
  Download,
  Eye,
  Tag,
  Activity
} from "lucide-react";
import { toast } from "sonner";

interface Tratamento {
  id: string;
  nome: string;
  codigo: string;
  categoria: string;
  preco: number;
  precoConvenio: number;
  tempoEstimado: number;
  descricao: string;
  materiais: string[];
  ativo: boolean;
  popularidade: number;
}

const categorias = [
  { id: "prevencao", nome: "Prevenção", cor: "bg-green-100 text-green-800" },
  { id: "restauracao", nome: "Restauração", cor: "bg-blue-100 text-blue-800" },
  { id: "endodontia", nome: "Endodontia", cor: "bg-purple-100 text-purple-800" },
  { id: "periodontia", nome: "Periodontia", cor: "bg-pink-100 text-pink-800" },
  { id: "cirurgia", nome: "Cirurgia", cor: "bg-red-100 text-red-800" },
  { id: "ortodontia", nome: "Ortodontia", cor: "bg-orange-100 text-orange-800" },
  { id: "protese", nome: "Prótese", cor: "bg-yellow-100 text-yellow-800" },
  { id: "estetica", nome: "Estética", cor: "bg-cyan-100 text-cyan-800" },
  { id: "implante", nome: "Implantodontia", cor: "bg-indigo-100 text-indigo-800" },
  { id: "pediatria", nome: "Odontopediatria", cor: "bg-teal-100 text-teal-800" },
];

const tratamentosIniciais: Tratamento[] = [
  {
    id: "1",
    nome: "Limpeza Dental (Profilaxia)",
    codigo: "PREV001",
    categoria: "prevencao",
    preco: 150,
    precoConvenio: 80,
    tempoEstimado: 30,
    descricao: "Remoção de placa bacteriana e tártaro, polimento dental.",
    materiais: ["Pasta profilática", "Escova Robinson", "Fio dental"],
    ativo: true,
    popularidade: 95
  },
  {
    id: "2",
    nome: "Restauração em Resina",
    codigo: "REST001",
    categoria: "restauracao",
    preco: 250,
    precoConvenio: 150,
    tempoEstimado: 45,
    descricao: "Restauração estética com resina composta fotopolimerizável.",
    materiais: ["Resina composta", "Ácido fosfórico", "Adesivo", "Matriz"],
    ativo: true,
    popularidade: 88
  },
  {
    id: "3",
    nome: "Tratamento de Canal",
    codigo: "ENDO001",
    categoria: "endodontia",
    preco: 800,
    precoConvenio: 500,
    tempoEstimado: 90,
    descricao: "Tratamento endodôntico para remoção da polpa dental infectada.",
    materiais: ["Limas endodônticas", "Hipoclorito", "Cone de guta-percha", "Cimento obturador"],
    ativo: true,
    popularidade: 72
  },
  {
    id: "4",
    nome: "Extração Simples",
    codigo: "CIR001",
    categoria: "cirurgia",
    preco: 200,
    precoConvenio: 120,
    tempoEstimado: 30,
    descricao: "Extração de dente com anestesia local.",
    materiais: ["Anestésico", "Fórceps", "Elevadores", "Sutura"],
    ativo: true,
    popularidade: 65
  },
  {
    id: "5",
    nome: "Clareamento Dental",
    codigo: "EST001",
    categoria: "estetica",
    preco: 1200,
    precoConvenio: 900,
    tempoEstimado: 60,
    descricao: "Clareamento dental a laser com gel clareador.",
    materiais: ["Gel clareador", "Protetor gengival", "Afastador labial"],
    ativo: true,
    popularidade: 82
  },
  {
    id: "6",
    nome: "Aplicação de Flúor",
    codigo: "PREV002",
    categoria: "prevencao",
    preco: 80,
    precoConvenio: 40,
    tempoEstimado: 15,
    descricao: "Aplicação tópica de flúor para prevenção de cáries.",
    materiais: ["Flúor gel", "Moldeira descartável"],
    ativo: true,
    popularidade: 90
  },
  {
    id: "7",
    nome: "Coroa de Porcelana",
    codigo: "PROT001",
    categoria: "protese",
    preco: 1500,
    precoConvenio: 1000,
    tempoEstimado: 120,
    descricao: "Confecção e instalação de coroa em porcelana.",
    materiais: ["Porcelana", "Cimento provisório", "Cimento definitivo"],
    ativo: true,
    popularidade: 58
  },
  {
    id: "8",
    nome: "Implante Dentário",
    codigo: "IMP001",
    categoria: "implante",
    preco: 3500,
    precoConvenio: 2800,
    tempoEstimado: 90,
    descricao: "Instalação de implante de titânio para reposição dental.",
    materiais: ["Implante de titânio", "Cicatrizador", "Kit cirúrgico"],
    ativo: true,
    popularidade: 45
  },
  {
    id: "9",
    nome: "Manutenção Ortodôntica",
    codigo: "ORT001",
    categoria: "ortodontia",
    preco: 180,
    precoConvenio: 100,
    tempoEstimado: 30,
    descricao: "Ajuste mensal de aparelho ortodôntico.",
    materiais: ["Elásticos", "Arcos", "Braquetes"],
    ativo: true,
    popularidade: 75
  },
  {
    id: "10",
    nome: "Raspagem Subgengival",
    codigo: "PER001",
    categoria: "periodontia",
    preco: 350,
    precoConvenio: 200,
    tempoEstimado: 60,
    descricao: "Tratamento periodontal para remoção de tártaro subgengival.",
    materiais: ["Curetas", "Ultrassom", "Anestésico"],
    ativo: true,
    popularidade: 55
  },
  {
    id: "11",
    nome: "Selante Dental",
    codigo: "PED001",
    categoria: "pediatria",
    preco: 100,
    precoConvenio: 60,
    tempoEstimado: 20,
    descricao: "Aplicação de selante em dentes permanentes para prevenção de cáries.",
    materiais: ["Selante", "Ácido fosfórico"],
    ativo: true,
    popularidade: 68
  },
  {
    id: "12",
    nome: "Faceta de Porcelana",
    codigo: "EST002",
    categoria: "estetica",
    preco: 2000,
    precoConvenio: 1600,
    tempoEstimado: 90,
    descricao: "Laminado cerâmico para correção estética dental.",
    materiais: ["Laminado cerâmico", "Cimento resinoso", "Ácido fluorídrico"],
    ativo: true,
    popularidade: 40
  },
];

export default function Tratamentos() {
  const [tratamentos, setTratamentos] = useState<Tratamento[]>(tratamentosIniciais);
  const [busca, setBusca] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>("todos");
  const [dialogAberto, setDialogAberto] = useState(false);
  const [dialogDetalhes, setDialogDetalhes] = useState(false);
  const [tratamentoSelecionado, setTratamentoSelecionado] = useState<Tratamento | null>(null);
  const [novoTratamento, setNovoTratamento] = useState({
    nome: "",
    codigo: "",
    categoria: "",
    preco: "",
    precoConvenio: "",
    tempoEstimado: "",
    descricao: "",
    materiais: ""
  });

  const tratamentosFiltrados = tratamentos.filter(t => {
    const matchBusca = t.nome.toLowerCase().includes(busca.toLowerCase()) ||
                       t.codigo.toLowerCase().includes(busca.toLowerCase());
    const matchCategoria = categoriaFiltro === "todos" || t.categoria === categoriaFiltro;
    return matchBusca && matchCategoria;
  });

  const getCategoriaInfo = (categoriaId: string) => {
    return categorias.find(c => c.id === categoriaId) || { nome: categoriaId, cor: "bg-gray-100 text-gray-800" };
  };

  const formatarPreco = (valor: number) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const formatarTempo = (minutos: number) => {
    if (minutos < 60) return `${minutos} min`;
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;
    return mins > 0 ? `${horas}h ${mins}min` : `${horas}h`;
  };

  const handleAdicionarTratamento = () => {
    if (!novoTratamento.nome || !novoTratamento.codigo || !novoTratamento.categoria) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    const novo: Tratamento = {
      id: Date.now().toString(),
      nome: novoTratamento.nome,
      codigo: novoTratamento.codigo,
      categoria: novoTratamento.categoria,
      preco: parseFloat(novoTratamento.preco) || 0,
      precoConvenio: parseFloat(novoTratamento.precoConvenio) || 0,
      tempoEstimado: parseInt(novoTratamento.tempoEstimado) || 30,
      descricao: novoTratamento.descricao,
      materiais: novoTratamento.materiais.split(",").map(m => m.trim()).filter(m => m),
      ativo: true,
      popularidade: 0
    };

    setTratamentos([...tratamentos, novo]);
    setDialogAberto(false);
    setNovoTratamento({
      nome: "",
      codigo: "",
      categoria: "",
      preco: "",
      precoConvenio: "",
      tempoEstimado: "",
      descricao: "",
      materiais: ""
    });
    toast.success("Tratamento adicionado com sucesso!");
  };

  const handleExcluirTratamento = (id: string) => {
    setTratamentos(tratamentos.filter(t => t.id !== id));
    toast.success("Tratamento removido com sucesso!");
  };

  const toggleAtivoTratamento = (id: string) => {
    setTratamentos(tratamentos.map(t => 
      t.id === id ? { ...t, ativo: !t.ativo } : t
    ));
    toast.success("Status do tratamento atualizado!");
  };

  const totalTratamentos = tratamentos.length;
  const tratamentosAtivos = tratamentos.filter(t => t.ativo).length;
  const precoMedio = tratamentos.reduce((acc, t) => acc + t.preco, 0) / tratamentos.length;
  const tempoMedio = Math.round(tratamentos.reduce((acc, t) => acc + t.tempoEstimado, 0) / tratamentos.length);

  const tratamentosPorCategoria = categorias.map(cat => ({
    ...cat,
    quantidade: tratamentos.filter(t => t.categoria === cat.id).length
  })).filter(c => c.quantidade > 0);

  return (
    <div className="w-full flex mr-50 bg-background">
      <Sidebar />
      <main className="flex-1 p-8 ml-64">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Tratamentos</h1>
              <p className="text-muted-foreground mt-1">Gestão de procedimentos odontológicos</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => toast.success("Exportando catálogo...")}>
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </Button>
              <Dialog open={dialogAberto} onOpenChange={setDialogAberto}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Novo Tratamento
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Adicionar Novo Tratamento</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="nome">Nome do Tratamento *</Label>
                        <Input
                          id="nome"
                          value={novoTratamento.nome}
                          onChange={(e) => setNovoTratamento({...novoTratamento, nome: e.target.value})}
                          placeholder="Ex: Limpeza Dental"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="codigo">Código *</Label>
                        <Input
                          id="codigo"
                          value={novoTratamento.codigo}
                          onChange={(e) => setNovoTratamento({...novoTratamento, codigo: e.target.value})}
                          placeholder="Ex: PREV001"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="categoria">Categoria *</Label>
                        <Select 
                          value={novoTratamento.categoria}
                          onValueChange={(value) => setNovoTratamento({...novoTratamento, categoria: value})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                          <SelectContent>
                            {categorias.map(cat => (
                              <SelectItem key={cat.id} value={cat.id}>{cat.nome}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="preco">Preço Particular (R$)</Label>
                        <Input
                          id="preco"
                          type="number"
                          value={novoTratamento.preco}
                          onChange={(e) => setNovoTratamento({...novoTratamento, preco: e.target.value})}
                          placeholder="0,00"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="precoConvenio">Preço Convênio (R$)</Label>
                        <Input
                          id="precoConvenio"
                          type="number"
                          value={novoTratamento.precoConvenio}
                          onChange={(e) => setNovoTratamento({...novoTratamento, precoConvenio: e.target.value})}
                          placeholder="0,00"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tempo">Tempo Estimado (minutos)</Label>
                      <Input
                        id="tempo"
                        type="number"
                        value={novoTratamento.tempoEstimado}
                        onChange={(e) => setNovoTratamento({...novoTratamento, tempoEstimado: e.target.value})}
                        placeholder="30"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="descricao">Descrição</Label>
                      <Textarea
                        id="descricao"
                        value={novoTratamento.descricao}
                        onChange={(e) => setNovoTratamento({...novoTratamento, descricao: e.target.value})}
                        placeholder="Descrição detalhada do procedimento..."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="materiais">Materiais (separados por vírgula)</Label>
                      <Input
                        id="materiais"
                        value={novoTratamento.materiais}
                        onChange={(e) => setNovoTratamento({...novoTratamento, materiais: e.target.value})}
                        placeholder="Material 1, Material 2, Material 3"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setDialogAberto(false)}>Cancelar</Button>
                    <Button onClick={handleAdicionarTratamento}>Adicionar Tratamento</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total de Tratamentos</p>
                    <p className="text-3xl font-bold text-foreground">{totalTratamentos}</p>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Stethoscope className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Tratamentos Ativos</p>
                    <p className="text-3xl font-bold text-green-600">{tratamentosAtivos}</p>
                  </div>
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Activity className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className=  " border border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Preço Médio</p>
                    <p className="text-3xl font-bold text-foreground">{formatarPreco(precoMedio)}</p>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Tempo Médio</p>
                    <p className="text-3xl font-bold text-foreground">{formatarTempo(tempoMedio)}</p>
                  </div>
                  <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="lista" className="space-y-6">
            <TabsList>
              <TabsTrigger value="lista">Lista de Tratamentos</TabsTrigger>
              <TabsTrigger value="categorias">Por Categoria</TabsTrigger>
              <TabsTrigger value="precos">Tabela de Preços</TabsTrigger>
            </TabsList>

            {/* Lista de Tratamentos */}
            <TabsContent value="lista">
              <Card className="border border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Procedimentos Cadastrados</CardTitle>
                    <div className="flex gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Buscar tratamento..."
                          value={busca}
                          onChange={(e) => setBusca(e.target.value)}
                          className="pl-10 w-64"
                        />
                      </div>
                      <Select value={categoriaFiltro} onValueChange={setCategoriaFiltro}>
                        <SelectTrigger className="w-48">
                          <Filter className="h-4 w-4 mr-2" />
                          <SelectValue placeholder="Categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="todos">Todas as Categorias</SelectItem>
                          {categorias.map(cat => (
                            <SelectItem key={cat.id} value={cat.id}>{cat.nome}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Código</TableHead>
                        <TableHead>Tratamento</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead>Preço Part.</TableHead>
                        <TableHead>Preço Conv.</TableHead>
                        <TableHead>Tempo</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Popularidade</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tratamentosFiltrados.map((tratamento) => {
                        const catInfo = getCategoriaInfo(tratamento.categoria);
                        return (
                          <TableRow key={tratamento.id}>
                            <TableCell className="font-mono text-sm">{tratamento.codigo}</TableCell>
                            <TableCell className="font-medium">{tratamento.nome}</TableCell>
                            <TableCell>
                              <Badge className={catInfo.cor}>{catInfo.nome}</Badge>
                            </TableCell>
                            <TableCell>{formatarPreco(tratamento.preco)}</TableCell>
                            <TableCell>{formatarPreco(tratamento.precoConvenio)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                {formatarTempo(tratamento.tempoEstimado)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge 
                                variant={tratamento.ativo ? "default" : "secondary"}
                                className="cursor-pointer"
                                onClick={() => toggleAtivoTratamento(tratamento.id)}
                              >
                                {tratamento.ativo ? "Ativo" : "Inativo"}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="w-16 bg-muted rounded-full h-2">
                                  <div 
                                    className="bg-primary h-2 rounded-full" 
                                    style={{ width: `${tratamento.popularidade}%` }}
                                  />
                                </div>
                                <span className="text-sm text-muted-foreground">{tratamento.popularidade}%</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => {
                                    setTratamentoSelecionado(tratamento);
                                    setDialogDetalhes(true);
                                  }}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => handleExcluirTratamento(tratamento.id)}
                                >
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Por Categoria */}
            <TabsContent value="categorias">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tratamentosPorCategoria.map((categoria) => (
                  <Card key={categoria.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Badge className={categoria.cor}>{categoria.nome}</Badge>
                        <span className="text-2xl font-bold">{categoria.quantidade}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {tratamentos
                          .filter(t => t.categoria === categoria.id)
                          .slice(0, 4)
                          .map(t => (
                            <div key={t.id} className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground truncate max-w-[60%]">{t.nome}</span>
                              <span className="font-medium">{formatarPreco(t.preco)}</span>
                            </div>
                          ))
                        }
                        {tratamentos.filter(t => t.categoria === categoria.id).length > 4 && (
                          <p className="text-sm text-muted-foreground text-center pt-2">
                            +{tratamentos.filter(t => t.categoria === categoria.id).length - 4} mais tratamentos
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Tabela de Preços */}
            <TabsContent value="precos">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Tag className="h-5 w-5" />
                      Tabela de Preços
                    </CardTitle>
                    <Button variant="outline" onClick={() => toast.success("Exportando tabela de preços...")}>
                      <Download className="h-4 w-4 mr-2" />
                      Exportar PDF
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {categorias.map((categoria) => {
                      const tratamentosCategoria = tratamentos.filter(t => t.categoria === categoria.id && t.ativo);
                      if (tratamentosCategoria.length === 0) return null;
                      
                      return (
                        <div key={categoria.id}>
                          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                            <Badge className={categoria.cor}>{categoria.nome}</Badge>
                          </h3>
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Procedimento</TableHead>
                                <TableHead>Tempo</TableHead>
                                <TableHead className="text-right">Particular</TableHead>
                                <TableHead className="text-right">Convênio</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {tratamentosCategoria.map((t) => (
                                <TableRow key={t.id}>
                                  <TableCell>{t.nome}</TableCell>
                                  <TableCell>{formatarTempo(t.tempoEstimado)}</TableCell>
                                  <TableCell className="text-right font-medium">{formatarPreco(t.preco)}</TableCell>
                                  <TableCell className="text-right text-muted-foreground">{formatarPreco(t.precoConvenio)}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Dialog de Detalhes */}
      <Dialog open={dialogDetalhes} onOpenChange={setDialogDetalhes}>
        <DialogContent className="max-w-2xl">
          {tratamentoSelecionado && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <Badge className={getCategoriaInfo(tratamentoSelecionado.categoria).cor}>
                    {getCategoriaInfo(tratamentoSelecionado.categoria).nome}
                  </Badge>
                  {tratamentoSelecionado.nome}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Código</p>
                    <p className="font-mono font-medium">{tratamentoSelecionado.codigo}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Tempo Estimado</p>
                    <p className="font-medium flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {formatarTempo(tratamentoSelecionado.tempoEstimado)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">Preço Particular</p>
                      <p className="text-2xl font-bold text-primary">{formatarPreco(tratamentoSelecionado.preco)}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">Preço Convênio</p>
                      <p className="text-2xl font-bold text-blue-600">{formatarPreco(tratamentoSelecionado.precoConvenio)}</p>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Descrição</p>
                  <p className="text-foreground">{tratamentoSelecionado.descricao}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Materiais Utilizados</p>
                  <div className="flex flex-wrap gap-2">
                    {tratamentoSelecionado.materiais.map((material, idx) => (
                      <Badge key={idx} variant="outline">{material}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Popularidade</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-muted rounded-full h-3">
                      <div 
                        className="bg-primary h-3 rounded-full transition-all" 
                        style={{ width: `${tratamentoSelecionado.popularidade}%` }}
                      />
                    </div>
                    <span className="font-medium">{tratamentoSelecionado.popularidade}%</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}