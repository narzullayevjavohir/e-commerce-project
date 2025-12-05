import React from "react";

function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Hero / Header */}
      <section className="bg-white py-24 text-center px-4 md:px-20">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
          About Furniro
        </h1>
        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
          Furniro is dedicated to creating modern, stylish, and comfortable
          furniture for your home and office. Our mission is to provide quality
          products with exceptional customer service.
        </p>
      </section>

      {/* Mission / Vision Section */}
      <section className="py-20 px-4 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div className="bg-white shadow-md rounded-lg p-8 hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To deliver high-quality, affordable, and stylish furniture that
            transforms living and working spaces.
          </p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-8 hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
          <p className="text-gray-600">
            To be the leading provider of modern furniture, inspiring creativity
            and comfort in every space.
          </p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-8 hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
          <p className="text-gray-600">
            Quality, reliability, innovation, and customer satisfaction are at
            the core of everything we do.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 md:px-20 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-12">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {["Alice", "Bob", "Charlie", "Diana"].map((name) => (
            <div
              key={name}
              className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition"
            >
              <div className="h-32 w-32 mx-auto mb-4 bg-gray-200 rounded-full"></div>
              <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
              <p className="text-gray-600 mt-2">Team Member</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center mt-auto">
        <p>&copy; 2025 Furniro. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default AboutPage;
