import { useState } from "react";
import { Sidebar } from "../components/dashboard/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Package,
  Search,
  Plus,
  AlertTriangle,
  TrendingDown,
  ShoppingCart,
  History,
  Filter,
  Download,
  Edit,
  Trash2,
  PackagePlus,
  BarChart3,
} from "lucide-react";
import { useToast } from "../hooks/use-toast";

interface Material {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  unit: string;
  unitPrice: number;
  supplier: string;
  lastPurchase: string;
  expirationDate?: string;
}

interface Purchase {
  id: string;
  materialId: string;
  materialName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  supplier: string;
  date: string;
  invoiceNumber: string;
}

const mockMaterials: Material[] = [
  {
    id: "1",
    name: "Resina Composta A2",
    category: "Restauração",
    currentStock: 15,
    minStock: 10,
    unit: "unidade",
    unitPrice: 89.90,
    supplier: "Dental Supply Co.",
    lastPurchase: "2024-01-10",
    expirationDate: "2025-06-15",
  },
  {
    id: "2",
    name: "Anestésico Lidocaína 2%",
    category: "Anestesia",
    currentStock: 5,
    minStock: 20,
    unit: "caixa",
    unitPrice: 45.00,
    supplier: "MedDental",
    lastPurchase: "2024-01-05",
    expirationDate: "2024-12-20",
  },
  {
    id: "3",
    name: "Luvas de Procedimento M",
    category: "Descartáveis",
    currentStock: 8,
    minStock: 15,
    unit: "caixa",
    unitPrice: 32.50,
    supplier: "Dental Supply Co.",
    lastPurchase: "2024-01-08",
  },
  {
    id: "4",
    name: "Amálgama",
    category: "Restauração",
    currentStock: 25,
    minStock: 10,
    unit: "cápsula",
    unitPrice: 12.00,
    supplier: "OdontoPro",
    lastPurchase: "2024-01-02",
  },
  {
    id: "5",
    name: "Fio de Sutura 4-0",
    category: "Cirúrgico",
    currentStock: 3,
    minStock: 10,
    unit: "envelope",
    unitPrice: 18.50,
    supplier: "MedDental",
    lastPurchase: "2023-12-28",
    expirationDate: "2025-03-10",
  },
  {
    id: "6",
    name: "Ionômero de Vidro",
    category: "Restauração",
    currentStock: 12,
    minStock: 8,
    unit: "kit",
    unitPrice: 125.00,
    supplier: "OdontoPro",
    lastPurchase: "2024-01-12",
    expirationDate: "2025-09-30",
  },
  {
    id: "7",
    name: "Sugador Descartável",
    category: "Descartáveis",
    currentStock: 2,
    minStock: 10,
    unit: "pacote",
    unitPrice: 15.00,
    supplier: "Dental Supply Co.",
    lastPurchase: "2024-01-03",
  },
  {
    id: "8",
    name: "Broca Diamantada 1012",
    category: "Instrumentos",
    currentStock: 20,
    minStock: 5,
    unit: "unidade",
    unitPrice: 8.50,
    supplier: "OdontoPro",
    lastPurchase: "2024-01-15",
  },
];

const mockPurchases: Purchase[] = [
  {
    id: "1",
    materialId: "1",
    materialName: "Resina Composta A2",
    quantity: 20,
    unitPrice: 89.90,
    totalPrice: 1798.00,
    supplier: "Dental Supply Co.",
    date: "2024-01-10",
    invoiceNumber: "NF-2024-0125",
  },
  {
    id: "2",
    materialId: "2",
    materialName: "Anestésico Lidocaína 2%",
    quantity: 10,
    unitPrice: 45.00,
    totalPrice: 450.00,
    supplier: "MedDental",
    date: "2024-01-05",
    invoiceNumber: "NF-2024-0098",
  },
  {
    id: "3",
    materialId: "6",
    materialName: "Ionômero de Vidro",
    quantity: 5,
    unitPrice: 125.00,
    totalPrice: 625.00,
    supplier: "OdontoPro",
    date: "2024-01-12",
    invoiceNumber: "NF-2024-0142",
  },
  {
    id: "4",
    materialId: "8",
    materialName: "Broca Diamantada 1012",
    quantity: 30,
    unitPrice: 8.50,
    totalPrice: 255.00,
    supplier: "OdontoPro",
    date: "2024-01-15",
    invoiceNumber: "NF-2024-0156",
  },
];

const categories = ["Todos", "Restauração", "Anestesia", "Descartáveis", "Cirúrgico", "Instrumentos"];

const Estoque = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Todos");
  const [showLowStock, setShowLowStock] = useState(false);
  const [isNewMaterialOpen, setIsNewMaterialOpen] = useState(false);
  const [isAddStockOpen, setIsAddStockOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const { toast } = useToast();

  const lowStockItems = mockMaterials.filter(m => m.currentStock <= m.minStock);
  const totalValue = mockMaterials.reduce((acc, m) => acc + (m.currentStock * m.unitPrice), 0);
  const totalItems = mockMaterials.reduce((acc, m) => acc + m.currentStock, 0);

  const filteredMaterials = mockMaterials.filter(material => {
    const matchesSearch = material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "Todos" || material.category === categoryFilter;
    const matchesLowStock = !showLowStock || material.currentStock <= material.minStock;
    return matchesSearch && matchesCategory && matchesLowStock;
  });

  const getStockStatus = (current: number, min: number) => {
    if (current === 0) return { label: "Esgotado", variant: "destructive" as const };
    if (current <= min * 0.5) return { label: "Crítico", variant: "destructive" as const };
    if (current <= min) return { label: "Baixo", variant: "warning" as const };
    return { label: "Normal", variant: "success" as const };
  };

  const handleAddMaterial = () => {
    toast({
      title: "Material adicionado",
      description: "O novo material foi cadastrado com sucesso.",
    });
    setIsNewMaterialOpen(false);
  };

  const handleAddStock = () => {
    toast({
      title: "Estoque atualizado",
      description: `Quantidade adicionada ao estoque de ${selectedMaterial?.name}.`,
    });
    setIsAddStockOpen(false);
    setSelectedMaterial(null);
  };

  const handleExportReport = () => {
    toast({
      title: "Exportando relatório",
      description: "O relatório de estoque está sendo gerado em PDF.",
    });
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Estoque</h1>
            <p className="text-muted-foreground mt-1">
              Gerencie materiais odontológicos e controle de inventário
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleExportReport}>
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>
            <Dialog open={isNewMaterialOpen} onOpenChange={setIsNewMaterialOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Material
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Cadastrar Novo Material</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Nome do Material</Label>
                    <Input placeholder="Ex: Resina Composta A3" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Categoria</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.filter(c => c !== "Todos").map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Unidade</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="unidade">Unidade</SelectItem>
                          <SelectItem value="caixa">Caixa</SelectItem>
                          <SelectItem value="pacote">Pacote</SelectItem>
                          <SelectItem value="kit">Kit</SelectItem>
                          <SelectItem value="envelope">Envelope</SelectItem>
                          <SelectItem value="capsula">Cápsula</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Quantidade Inicial</Label>
                      <Input type="number" placeholder="0" />
                    </div>
                    <div className="space-y-2">
                      <Label>Estoque Mínimo</Label>
                      <Input type="number" placeholder="10" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Preço Unitário (R$)</Label>
                      <Input type="number" step="0.01" placeholder="0,00" />
                    </div>
                    <div className="space-y-2">
                      <Label>Validade</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Fornecedor</Label>
                    <Input placeholder="Nome do fornecedor" />
                  </div>
                  <Button onClick={handleAddMaterial} className="w-full">
                    Cadastrar Material
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4  border border-border border-l-primary">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total de Itens</p>
                  <p className="text-2xl font-bold text-foreground">{totalItems}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {mockMaterials.length} materiais cadastrados
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4  border border-border border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Valor em Estoque</p>
                  <p className="text-2xl font-bold text-foreground">
                    R$ {totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Custo total do inventário
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4  border border-border  border-l-amber-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Estoque Baixo</p>
                  <p className="text-2xl font-bold text-foreground">{lowStockItems.length}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Itens abaixo do mínimo
                  </p>
                </div>
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-amber-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4  border border-border border-l-red-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Alertas</p>
                  <p className="text-2xl font-bold text-foreground">
                    {lowStockItems.filter(m => m.currentStock <= m.minStock * 0.5).length}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Itens em estado crítico
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Low Stock Alerts */}
        {lowStockItems.length > 0 && (
          <Card className="mb-8 border-amber-500/50 bg-amber-500/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 text-amber-600">
                <AlertTriangle className="w-5 h-5" />
                Alertas de Reposição
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {lowStockItems.map(item => (
                  <Badge 
                    key={item.id} 
                    variant="outline" 
                    className="py-2 px-4 border-amber-500/50 text-amber-700 bg-amber-50"
                  >
                    <AlertTriangle className="w-3 h-3 mr-2" />
                    {item.name}: {item.currentStock}/{item.minStock} {item.unit}s
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Content */}
        <Tabs defaultValue="materials" className="space-y-6">
          <TabsList>
            <TabsTrigger value="materials" className="gap-2">
              <Package className="w-4 h-4" />
              Materiais
            </TabsTrigger>
            <TabsTrigger value="purchases" className="gap-2">
              <History className="w-4 h-4" />
              Histórico de Compras
            </TabsTrigger>
          </TabsList>

          {/* Materials Tab */}
          <TabsContent value="materials">
            <Card className="border border-border ">
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 ">
                  <CardTitle>Lista de Materiais</CardTitle>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Buscar material..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="w-40">
                        <Filter className="w-4 h-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      variant={showLowStock ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShowLowStock(!showLowStock)}
                    >
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Estoque Baixo
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Material</TableHead>
                      <TableHead>Categoria</TableHead>
                      <TableHead className="text-center">Estoque</TableHead>
                      <TableHead className="text-center">Mínimo</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Valor Unit.</TableHead>
                      <TableHead>Fornecedor</TableHead>
                      <TableHead className="text-center">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMaterials.map((material) => {
                      const status = getStockStatus(material.currentStock, material.minStock);
                      return (
                        <TableRow key={material.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{material.name}</p>
                              {material.expirationDate && (
                                <p className="text-xs text-muted-foreground">
                                  Validade: {new Date(material.expirationDate).toLocaleDateString('pt-BR')}
                                </p>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{material.category}</Badge>
                          </TableCell>
                          <TableCell className="text-center font-semibold">
                            {material.currentStock} {material.unit}s
                          </TableCell>
                          <TableCell className="text-center text-muted-foreground">
                            {material.minStock}
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant={status.variant === "success" ? "outline" : status.variant === "warning" ? "outline" : status.variant}
                              className={status.variant === "warning" ? "border-amber-500 text-amber-600 bg-amber-50" : status.variant === "success" ? "bg-green-100 text-green-700 border-green-200" : ""}
                            >
                              {status.label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            R$ {material.unitPrice.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {material.supplier}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center justify-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  setSelectedMaterial(material);
                                  setIsAddStockOpen(true);
                                }}
                              >
                                <PackagePlus className="w-4 h-4 text-green-600" />
                              </Button>
                              <Button variant="ghost" size="icon">
                                <Edit className="w-4 h-4 text-muted-foreground" />
                              </Button>
                              <Button variant="ghost" size="icon">
                                <Trash2 className="w-4 h-4 text-red-500" />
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

          {/* Purchases History Tab */}
          <TabsContent value="purchases">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Histórico de Compras</CardTitle>
                  <Button>
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Nova Compra
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>Nota Fiscal</TableHead>
                      <TableHead>Material</TableHead>
                      <TableHead className="text-center">Quantidade</TableHead>
                      <TableHead className="text-right">Valor Unit.</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead>Fornecedor</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockPurchases.map((purchase) => (
                      <TableRow key={purchase.id}>
                        <TableCell>
                          {new Date(purchase.date).toLocaleDateString('pt-BR')}
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {purchase.invoiceNumber}
                        </TableCell>
                        <TableCell className="font-medium">
                          {purchase.materialName}
                        </TableCell>
                        <TableCell className="text-center">
                          {purchase.quantity}
                        </TableCell>
                        <TableCell className="text-right">
                          R$ {purchase.unitPrice.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right font-semibold text-green-600">
                          R$ {purchase.totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {purchase.supplier}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Stock Dialog */}
        <Dialog open={isAddStockOpen} onOpenChange={setIsAddStockOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Adicionar ao Estoque</DialogTitle>
            </DialogHeader>
            {selectedMaterial && (
              <div className="space-y-4 py-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="font-medium">{selectedMaterial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Estoque atual: {selectedMaterial.currentStock} {selectedMaterial.unit}s
                  </p>
                </div>
                <div className="space-y-2">
                  <Label>Quantidade a Adicionar</Label>
                  <Input type="number" placeholder="0" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Preço Unitário (R$)</Label>
                    <Input type="number" step="0.01" defaultValue={selectedMaterial.unitPrice} />
                  </div>
                  <div className="space-y-2">
                    <Label>Nota Fiscal</Label>
                    <Input placeholder="NF-2024-XXXX" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Nova Validade (opcional)</Label>
                  <Input type="date" />
                </div>
                <Button onClick={handleAddStock} className="w-full">
                  <PackagePlus className="w-4 h-4 mr-2" />
                  Confirmar Entrada
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default Estoque;