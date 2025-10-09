import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = ["Home", "About", "Services", "Contact"];

  return (
    <nav className="[background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] text-white shadow-lg fixed top-0 left-0 w-full z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide hover:scale-105 transition-transform duration-300 cursor-pointer">
          MAAN<span className="text-yellow-300"> OX</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          {menuItems.map((item) => (
            <li key={item} className="relative group cursor-pointer">
              <a
                href="/"
                className="hover:text-yellow-300 transition-colors duration-300"
              >
                {item}
              </a>
              {/* Animated Underline */}
              <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg hover:bg-white/20 transition duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 bg-black/80 backdrop-blur-lg px-6 py-4 text-center">
          {menuItems.map((item) => (
            <li key={item} className="cursor-pointer">
              <a
                href="/"
                className="block py-2 text-white hover:text-yellow-300 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
