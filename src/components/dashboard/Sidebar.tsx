import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  DollarSign, 
  UserCog, 
  Activity, 
  Package, 
  Settings 
} from "lucide-react";
import { NavLink } from "../../components/NavLink";
import { cn } from "../../lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Users, label: "Pacientes", path: "/pacientes" },
  { icon: Calendar, label: "Consultas", path: "/consultas" },
  { icon: DollarSign, label: "Financeiro", path: "/financeiro" },
  { icon: UserCog, label: "Dentistas", path: "/dentistas" },
  { icon: Activity, label: "Tratamentos", path: "/tratamentos" },
  { icon: Package, label: "Estoque", path: "/estoque" },
  { icon: Settings, label: "Configurações", path: "/configuracoes" },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-clinical-blue-dark">DentalPro</h1>
            <p className="text-xs text-muted-foreground">Gestão Odontológica</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
              "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
            activeClassName="bg-primary/10 text-primary font-medium"
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold text-primary">AD</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-muted-foreground">admin@dentalpro.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
