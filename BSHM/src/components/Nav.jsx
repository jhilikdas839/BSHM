import React, { useState } from "react";
import logo from "../assets/logo.png";

const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full h-16 md:h-20 z-50 bg-white shadow-sm border-b">
      
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-blue-900 text-xl md:text-2xl font-bold cursor-pointer">
          <img src={logo} alt="" srcset="" />
        </h1>

        {/* 🔥 Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-blue-900 font-medium">
          <li>
            <a href="#home" className="hover:text-blue-600 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#courses" className="hover:text-blue-600 transition">
              Courses
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
          </li>
          <li>
            <a href="#placement" className="hover:text-blue-600 transition">
              Placement
            </a>
          </li>
          <li>
            <a href="#faq" className="hover:text-blue-600 transition">
              FAQ
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* 🔥 Mobile Icon */}
        <div
          className="md:hidden text-blue-900 text-2xl cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </div>
      </div>

      {/* 🔥 Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 py-4 space-y-4 text-blue-900 border-t">

          <a href="#home" onClick={() => setOpen(false)} className="block hover:text-blue-600">
            Home
          </a>

          <a href="#courses" onClick={() => setOpen(false)} className="block hover:text-blue-600">
            Courses
          </a>

          <a href="#about" onClick={() => setOpen(false)} className="block hover:text-blue-600">
            About
          </a>

          <a href="#placement" onClick={() => setOpen(false)} className="block hover:text-blue-600">
            Placement
          </a>

          <a href="#faq" onClick={() => setOpen(false)} className="block hover:text-blue-600">
            FAQ
          </a>

          

        </div>
      )}
    </nav>
  );
};

export default Nav;