import React from "react";
import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders" },
  { href: "/users", label: "Users" },
  { href: "/settings", label: "Settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md hidden md:flex flex-col p-5">
        <h2 className="text-2xl font-bold mb-8">Dashboard</h2>

        <nav className="flex flex-col gap-4 text-gray-700">
          {links.map((link) => (
            <Link
              key={link.href}
              href={`/admin${link.href !== "/dashboard" ? "/dashboard" : ""}${
                link.href
              }`}
              className="hover:text-blue-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <h1 className="font-semibold text-lg">E-commerce Dashboard</h1>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search..."
              className="border rounded px-3 py-1 focus:outline-none"
            />
            <div className="w-9 h-9 rounded-full bg-gray-300"></div>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
