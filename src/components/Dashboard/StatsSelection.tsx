"use client";

import { MdPeople, MdAttachMoney, MdShoppingCart, MdPersonAdd } from "react-icons/md";
import { StatCard } from "@/components/Dashboard/StatCard";

export default function StatsSelection() {
  const stats = [
    { title: "Total Users", value: "1,245", icon: <MdPeople /> },
    { title: "Revenue", value: "$25,430", icon: <MdAttachMoney /> },
    { title: "Orders", value: "1,245", icon: <MdShoppingCart /> },
    { title: "New Users", value: "312", icon: <MdPersonAdd /> },
  ];

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          xl:grid-cols-4 
          gap-4 sm:gap-6
        "
      >
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={<div className="text-2xl">{stat.icon}</div>}
          />
        ))}
      </div>
    </div>
  );
}