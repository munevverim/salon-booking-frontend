import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <div className="brand-badge">KB</div>
          <span>Kuaför Randevu Sistemi</span>
        </div>
        <div className="nav-links">
          <Link
            to="/"
            className={`nav-link ${isActive("/") ? "active" : ""}`}
          >
            Hizmetler
          </Link>
          <Link
            to="/book"
            className={`nav-link ${isActive("/book") ? "active" : ""}`}
          >
            Randevu Al
          </Link>
          <Link
            to="/admin/appointments"
            className={`nav-link ${isActive("/admin/appointments") ? "active" : ""}`}
          >
            Admin – Randevular
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
