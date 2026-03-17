import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-yellow-400 font-semibold"
      : "hover:text-yellow-300 transition-colors";

  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">MyApp</h1>

        <nav className="hidden md:flex space-x-6 items-center">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/products" className={linkStyle}>
            Products
          </NavLink>
          <NavLink to="/profile" className={linkStyle}>
            Profile
          </NavLink>
          {!user ? (
            <NavLink to="/login" className={linkStyle}>
              Login
            </NavLink>
          ) : (
            <button
              onClick={logout}
              className="text-slate-200 hover:text-white transition-colors"
            >
              Logout
            </button>
          )}
          {user && <span className="text-sm text-slate-300">{user.role}</span>}
        </nav>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3 bg-gray-800">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/products" className={linkStyle}>
            Products
          </NavLink>
          <NavLink to="/profile" className={linkStyle}>
            Profile
          </NavLink>
          {!user ? (
            <NavLink to="/login" className={linkStyle}>
              Login
            </NavLink>
          ) : (
            <button
              onClick={logout}
              className="text-slate-200 hover:text-white transition-colors"
            >
              Logout
            </button>
          )}
          {user && <div className="text-sm text-slate-300">Role: {user.role}</div>}
        </div>
      )}
    </header>
  );
}