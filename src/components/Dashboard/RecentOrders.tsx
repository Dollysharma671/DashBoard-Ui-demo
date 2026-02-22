"use client";

import { useState } from "react";
import { MdSearch } from "react-icons/md";

const orders = Array.from({ length: 25 }, (_, i) => ({
  id: `#ORD-${(i + 1).toString().padStart(3, "0")}`,
  customer: `Customer ${i + 1}`,
  date: `2026-02-${(i % 28 + 1).toString().padStart(2, "0")}`,
  amount: `$${Math.floor(Math.random() * 500) + 50}`,
  status: ["Completed", "Pending", "Cancelled"][i % 3],
}));

export default function RecentOrders() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const rowsPerPage = 10;

  const filteredOrders = orders.filter(
    (order) =>
      (order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (statusFilter === "All" || order.status === statusFilter)
  );

  const totalPages = Math.ceil(filteredOrders.length / rowsPerPage);

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  const currentOrders = filteredOrders.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const getStatusStyle = (status: string) => {
    if (status === "Completed") return "bg-green-500 text-white";
    if (status === "Pending") return "bg-yellow-500 text-white";
    return "bg-red-500 text-white";
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md w-full">
      <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-gray-100">
        Recent Orders
      </h2>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 items-start md:items-center">
        <div className="relative w-full md:w-1/2">
          <MdSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 dark:text-gray-300" />
          <input
            type="text"
            placeholder="Search by Order ID or Customer"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-1/4"
        >
          <option value="All">All Statuses</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table for Desktop */}
      <div className="hidden md:block overflow-x-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <table className="w-full text-left border-collapse min-w-full">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr className="text-gray-600 dark:text-gray-300 text-sm">
              <th className="py-3 px-4">Order ID</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {currentOrders.map((order, index) => (
              <tr
                key={order.id}
                className={`hover:bg-gray-50 dark:hover:bg-gray-700 text-sm ${
                  index % 2 === 0 ? "bg-gray-50 dark:bg-gray-700/50" : ""
                }`}
              >
                <td className="py-3 px-4">{order.id}</td>
                <td className="py-3 px-4">{order.customer}</td>
                <td className="py-3 px-4">{order.date}</td>
                <td className="py-3 px-4">{order.amount}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden flex flex-col gap-4">
        {currentOrders.map((order) => (
          <div
            key={order.id}
            className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
          >
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Order ID: <span className="text-gray-900 dark:text-gray-100">{order.id}</span>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Customer: <span className="text-gray-900 dark:text-gray-100">{order.customer}</span>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Date: <span className="text-gray-900 dark:text-gray-100">{order.date}</span>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Amount: <span className="text-gray-900 dark:text-gray-100">{order.amount}</span>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Status:{" "}
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex flex-col md:flex-row justify-between mt-4 gap-2 md:gap-0 items-start md:items-center">
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className="px-4 py-1 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors duration-200"
          >
            Prev
          </button>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="px-4 py-1 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors duration-200"
          >
            Next
          </button>
        </div>
        <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 md:mt-0">
          Page {currentPage} of {totalPages}
        </p>
      </div>
    </div>
  );
}