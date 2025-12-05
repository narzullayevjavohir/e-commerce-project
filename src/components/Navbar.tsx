"use client";
import Link from "next/link";
import { useUser, UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";

const navbarLinks = ["Home", "Shop", "About", "Contact"];

export default function Navbar() {
  const { isSignedIn } = useUser();
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <nav className="w-full sticky top-0 bg-white shadow-md px-6 py-4 flex items-center justify-between z-50">
      <h1 className="text-2xl font-bold text-gray-800">E-Shop</h1>

      <ul className="hidden md:flex items-center gap-6 text-gray-600 font-medium">
        {navbarLinks.map((link) => (
          <Link
            href={link === "Home" ? "/" : `/${link.toLowerCase()}`}
            key={link}
          >
            <li className="hover:text-gray-900 transition cursor-pointer">
              {link}
            </li>
          </Link>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        <Link href="/cart">
          <button className="px-4 py-2 rounded-md border border-black hover:bg-black hover:text-white transition">
            Cart
          </button>
        </Link>
        <Link href="/favorites">
          <button className="px-4 py-2 rounded-md border border-black hover:bg-black hover:text-white transition">
            Favorites
          </button>
        </Link>
        {isSignedIn ? (
          <UserButton />
        ) : (
          <Link href={"/login"}>
            <button className="cursor-pointer px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition">
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
}
