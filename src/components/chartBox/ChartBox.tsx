import { Link } from "react-router-dom";
import "./chartbox.scss";
import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";

interface ChartBoxProps {
  title: string;
  number: string;
  icon: string;
  chartData: any[];
  dataKey: string;
  color: string;
  percentage: number;
}

export default function ChartBox({
  title,
  number,
  icon,
  chartData,
  dataKey,
  color,
  percentage,
}: ChartBoxProps) {
  return (
    <div className="chartBox">
      <div className="boxInfo">
        <div className="title">
          <img src="/user.svg" alt="" />
          <span>{title}</span>
        </div>
        <h1>{number}</h1>
        <Link style={{ color }} to="/">
          View all
        </Link>
      </div>
      <div className="chartInfo">
        <div className="chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <Tooltip
                labelStyle={{ display: "none" }}
                position={{ x: 10, y: 60 }}
                contentStyle={{ background: "transparent", border: "none" }}
              />
              <Line
                type="monotone"
                dataKey={dataKey}
                stroke={color}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="texts">
          <span
            className="percentage"
            style={{ color: percentage < 0 ? "tomato" : "limegreen" }}
          >
            {percentage}%
          </span>
          <span className="duration">this month</span>
        </div>
      </div>
    </div>
  );
}
