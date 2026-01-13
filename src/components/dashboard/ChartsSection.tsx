import { useMemo } from "react";
import { Card } from "../../components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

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
      {/* Monthly Patients Flow */}
      <Card className="p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Fluxo Mensal de Pacientes
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />

            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E3E7ED",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.04)",
                color: "#1F3B75",
                fontSize: "14px",
                padding: "10px 12px"
              }}
              labelStyle={{
                color: "#6B7A99",
                fontWeight: 500
              }}
            />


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

      {/* Plan Distribution */}
      <Card className="p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Distribuição por Tipo de Plano</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={planDistribution}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {planDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      {/* Most Performed Treatments */}

      <Card className="p-6 border border-border lg:col-span-2">
        <h3 className="text-lg font-semibold text-foreground mb-4">Tratamentos Mais Realizados</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={treatmentsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
            <XAxis dataKey="name" stroke="hsl(var(--color-muted-foreground))" />
            <YAxis stroke="hsl(var(--color-muted-foreground))" />

            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E3E7ED",
                borderRadius: "10px",
                boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                color: "#1F3B75",
                fontSize: "14px",
                padding: "10px 12px"
              }}
              labelStyle={{
                color: "#6B7A99",
                fontWeight: 500
              }}
              cursor={{ fill: "rgba(46, 204, 112, 0.12)" }}
            />

            <Bar dataKey="value" fill="#2ECC70" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

    </div>
  );
};