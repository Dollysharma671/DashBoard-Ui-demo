"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { month: "Jan", revenue: 4000, orders: 120 },
  { month: "Feb", revenue: 3000, orders: 90 },
  { month: "Mar", revenue: 5000, orders: 150 },
  { month: "Apr", revenue: 4000, orders: 100 },
  { month: "May", revenue: 6000, orders: 180 },
];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-700 p-3 rounded-lg shadow-md border border-gray-200 dark:border-gray-600 text-sm w-40 sm:w-48">
        <p className="font-semibold text-gray-500 dark:text-gray-300">{`Month: ${label}`}</p>
        <p className="font-bold text-green-600 dark:text-green-400">{`Revenue: $${payload[0].value}`}</p>
        <p className="font-bold text-blue-600 dark:text-blue-400">{`Orders: ${payload[1].value}`}</p>
      </div>
    );
  }
  return null;
};

export default function Charts() {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 w-full">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
        Revenue & Orders Chart
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="top"
            height={36}
            wrapperStyle={{ fontSize: "0.85rem", color: "#6b7280" }}
          />
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#4ade80" stopOpacity={0.2} />
            </linearGradient>
            <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.2} />
            </linearGradient>
          </defs>

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="url(#colorRevenue)"
            strokeWidth={3}
            activeDot={{ r: 6 }}
            dot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="orders"
            stroke="url(#colorOrders)"
            strokeWidth={3}
            activeDot={{ r: 6 }}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}