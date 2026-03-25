import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import type { ReactNode } from "react"; // ✅ FIXED

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navItem = (path: string, name: string, icon: ReactNode) => (
    <Link
      to={path}
      onClick={() => setOpen(false)}
      className={`flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-300
        ${
          location.pathname === path
            ? "bg-green-600 text-white font-semibold"
            : "hover:bg-green-500 hover:text-white"
        }`}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {name}
    </Link>
  );

  return (
    <header className="bg-[#0d1b2a] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/profile.jpg"
            alt="Profile"
            className="w-10 h-10 rounded-full border-2 border-green-500 object-cover"
          />
          <span className="font-bold tracking-wide">Belete Sisay</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-4">
          {navItem("/", "Home", "🏠")}
          {navItem("/about", "About", "👤")}
          {navItem("/skills", "Skills", "💻")}
          {navItem("/experience", "Experience", "💼")}
          {navItem("/education", "Education", "🎓")}
          {navItem("/certifications", "Certifications", "📜")}
          {navItem("/contact", "Contact", "✉️")}
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden bg-green-600 px-3 py-2 rounded hover:bg-green-700 transition"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="md:hidden flex flex-col gap-2 px-4 pb-4 bg-[#0d1b2a]">
          {navItem("/", "Home", "🏠")}
          {navItem("/about", "About", "👤")}
          {navItem("/skills", "Skills", "💻")}
          {navItem("/experience", "Experience", "💼")}
          {navItem("/education", "Education", "🎓")}
          {navItem("/certifications", "Certifications", "📜")}
          {navItem("/contact", "Contact", "✉️")}
        </nav>
      )}
    </header>
  );
}