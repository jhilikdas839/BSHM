import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="w-full bg-blue-900 text-white pt-12 pb-6 px-4">

      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-4">

        {/* 🔹 Logo & About */}
        <div>
          <h2 className="text-xl font-bold mb-3">BSHM</h2>
          <p className="text-sm text-gray-300">
            Leading institute for culinary & hospitality management with strong placement support and industry-focused training.
          </p>
        </div>

        {/* 🔹 Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">

            <li>
              <a href="#home" className="hover:text-white transition">
                Home
              </a>
            </li>

            <li>
              <a href="#courses" className="hover:text-white transition">
                Courses
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-white transition">
                About
              </a>
            </li>

            <li>
              <a href="#placement" className="hover:text-white transition">
                Placement
              </a>
            </li>

            <li>
              <a href="#faq" className="hover:text-white transition">
                FAQ
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-white transition">
                Contact
              </a>
            </li>

          </ul>
        </div>

        {/* 🔹 Programs */}
        <div>
          <h3 className="font-semibold mb-3">Programs</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Diploma in Culinary</li>
            <li>Bachelor's Program</li>
            <li>Master's Program</li>
            <li>Hospitality Management</li>
          </ul>
        </div>

        {/* 🔹 Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact Us</h3>

          <p className="text-sm text-gray-300 mb-2">
            📍 Mahiskapur Road, B-zone, Durgapur - 05
          </p>

          <p className="text-sm text-gray-300 mb-2">
            📞 +91 9800884979 | +91 9800883979
          </p>

          {/* 🔥 WhatsApp CTA */}
          <a
            href="https://wa.me/917908880693?text=Hi%2C%20I%20want%20to%20know%20about%20BSHM%20admission"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full text-sm transition"
          >
            📲 Enquiry on WhatsApp
          </a>
        </div>

      </div>

      {/* 🔥 Bottom */}
      <div className="border-t border-white/20 mt-8 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} BSHM. All rights reserved. Developed by Cyption
      </div>

    </footer>
  );
};

export default Footer;