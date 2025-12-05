import Link from "next/link";
import React from "react";

function Home() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-white py-32 flex flex-col items-center justify-center text-center px-4 md:px-20">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Welcome to Furniro
        </h1>
        <p className="text-gray-600 text-lg md:text-2xl mb-8 max-w-2xl">
          Discover modern furniture to make your home and office stylish,
          comfortable, and unique.
        </p>
        <Link href="/shop">
          <button className="bg-blue-600 cursor-pointer text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-blue-700 transition">
            Start Shopping
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center mt-auto">
        <p>&copy; 2025 Furniro. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
