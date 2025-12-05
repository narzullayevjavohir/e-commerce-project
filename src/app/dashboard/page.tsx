"use client";

import React from "react";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <p className="text-gray-500">Total Products</p>
          <p className="text-3xl font-bold">120</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <p className="text-gray-500">Orders</p>
          <p className="text-3xl font-bold">32</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <p className="text-gray-500">Users</p>
          <p className="text-3xl font-bold">540</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <p className="text-gray-500">Favorites</p>
          <p className="text-3xl font-bold">18</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-2">Welcome Back 👋</h2>
        <p className="text-gray-600">
          Here you can manage products, orders, users, and keep track of your
          e-commerce performance.
        </p>
      </div>
    </div>
  );
}
