import { Bar, BarChart, ResponsiveContainer, Tooltip } from "recharts";

interface BarChartBoxProps {
  title: string;
  chartData: object[];
  dataKey: string;
  color: string;
}

export default function BarChartBox({
  title,
  chartData,
  dataKey,
  color,
}: BarChartBoxProps) {
  return (
    <div className="barChartBox">
      <h1>{title}</h1>
      <div className="chart">
        <ResponsiveContainer width="99%" height={150}>
          <BarChart data={chartData}>
            <Tooltip
              labelStyle={{ display: "none" }}
              contentStyle={{ background: "#2a3447", borderRadius: "5px" }}
            />
            <Bar dataKey={dataKey} fill={color} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
