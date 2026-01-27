import { useMemo } from "react";
import { Card } from "../../components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const monthlyData = [
  { month: "Jan", patients: 45 },
  { month: "Fev", patients: 52 },
  { month: "Mar", patients: 61 },
  { month: "Abr", patients: 58 },
  { month: "Mai", patients: 70 },
  { month: "Jun", patients: 68 },
];

const treatmentsData = [
  { name: "Limpeza", value: 145 },
  { name: "Ortodontia", value: 89 },
  { name: "Canal", value: 54 },
  { name: "Implante", value: 38 },
  { name: "Outros", value: 74 },
];

const planDistribution = [
  { name: "Particular", value: 45, color: "hsl(212, 100%, 62%)" },
  { name: "Convênio", value: 35, color: "hsl(145, 63%, 49%)" },
  { name: "Urgência", value: 20, color: "hsl(38, 92%, 50%)" },
];

export const ChartsSection = () => {
  const clinicalSuccess = useMemo(() => {
    const value = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-clinical-success")
      .trim();
    return value ? `hsl(${value})` : "#2ECC70";
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Linha */}
      <Card className="p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">
          Fluxo Mensal de Pacientes
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="patients"
              stroke="#3EA7FF"
              strokeWidth={3}
              dot={{ fill: "#3EA7FF", r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Pizza */}
      <Card className="p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">
          Distribuição por Tipo de Plano
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={planDistribution}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label={({ name, percent }) =>
                `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
              }
            >
              {planDistribution.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      {/* Barras */}
      <Card className="p-6 border border-border lg:col-span-2">
        <h3 className="text-lg font-semibold mb-4">
          Tratamentos Mais Realizados
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={treatmentsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="value"
              fill={clinicalSuccess}
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};
