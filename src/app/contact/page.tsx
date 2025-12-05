import React from "react";

function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-white py-24 text-center px-4 md:px-20">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
          Contact Us
        </h1>
        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
          Have questions or need assistance? Our team is here to help you with
          anything you need. Get in touch with us today!
        </p>
      </section>

      {/* Contact Info and Form */}
      <section className="py-20 px-4 md:px-20 flex flex-col md:flex-row gap-12">
        {/* Contact Info */}
        <div className="md:w-1/2 bg-white shadow-md rounded-lg p-8">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-4">
            You can reach us via email, phone, or visit our office at the
            address below.
          </p>
          <ul className="text-gray-600 space-y-3">
            <li>
              <strong>Email:</strong> support@furniro.com
            </li>
            <li>
              <strong>Phone:</strong> +1 (555) 123-4567
            </li>
            <li>
              <strong>Address:</strong> 123 Modern Street, City, Country
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div className="md:w-1/2 bg-white shadow-md rounded-lg p-8">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            Send Us a Message
          </h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            ></textarea>
            <button
              type="submit"
              className="bg-blue-600 text-white py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center mt-auto">
        <p>&copy; 2025 Furniro. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default ContactPage;
