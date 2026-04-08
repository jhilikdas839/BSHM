import React, { useState } from "react";

const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full h-16 md:h-20 z-50 bg-white shadow-sm border-b">
      
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-blue-900 text-xl md:text-2xl font-bold">
          BSHM
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-blue-900 font-medium">
          <li className="hover:text-blue-600 transition cursor-pointer">Home</li>
          <li className="hover:text-blue-600 transition cursor-pointer">Courses</li>
          <li className="hover:text-blue-600 transition cursor-pointer">About</li>
          <li className="hover:text-blue-600 transition cursor-pointer">Contact</li>
        </ul>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-blue-900 text-2xl cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          ☰
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 py-4 space-y-4 text-blue-900 border-t">
          <p className="hover:text-blue-600 cursor-pointer">Home</p>
          <p className="hover:text-blue-600 cursor-pointer">Courses</p>
          <p className="hover:text-blue-600 cursor-pointer">About</p>
          <p className="hover:text-blue-600 cursor-pointer">Contact</p>
        </div>
      )}
    </nav>
  );
};

export default Nav;