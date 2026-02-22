"use client";

import { Card, CardContent } from "../ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Jan", revenue: 4000 },
  { name: "Feb", revenue: 3000 },
  { name: "Mar", revenue: 5000 },
  { name: "Apr", revenue: 4780 },
  { name: "May", revenue: 5890 },
];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-700 p-3 rounded-xl shadow-md border border-gray-200 dark:border-gray-600 text-sm w-44 sm:w-52">
        <p className="text-gray-500 dark:text-gray-300 font-semibold">{`Month: ${label}`}</p>
        <p className="text-blue-600 dark:text-blue-400 font-bold">{`Revenue: $${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

export function ChartCard() {
  return (
    <Card className="w-full">
      <CardContent className="p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
          Revenue Overview
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              stroke="#6b7280"
              tick={{ fontSize: 12, fill: "#6b7280" }}
            />
            <YAxis
              stroke="#6b7280"
              tick={{ fontSize: 12, fill: "#6b7280" }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#9ca3af", strokeWidth: 1, strokeDasharray: "3 3" }} />
            <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: "0.85rem", color: "#6b7280" }} />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={3}
              activeDot={{ r: 6, fill: "#3b82f6", stroke: "#1d4ed8", strokeWidth: 2 }}
              dot={{ r: 3, fill: "#3b82f6" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}