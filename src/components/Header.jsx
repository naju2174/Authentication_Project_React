import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-yellow-400 font-semibold"
      : "hover:text-yellow-300 transition-colors";

  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-xl font-bold">MyApp</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/login" className={linkStyle}>
            Login
          </NavLink>
          <NavLink to="/register" className={linkStyle}>
            Register
          </NavLink>
        </nav>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3 bg-gray-800">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/login" className={linkStyle}>
            Login
          </NavLink>
          <NavLink to="/register" className={linkStyle}>
            Register
          </NavLink>
        </div>
      )}
    </header>
  );
}