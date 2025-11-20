import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          <span className="icon"><i className="bi bi-globe2" aria-hidden /></span>
          <span className="link-text">Homepage</span>
        </NavLink>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/cidades" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          <span className="icon"><i className="bi bi-building" aria-hidden /></span>
          <span className="link-text">Cidade</span>
        </NavLink>

        <NavLink to="/continentes" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          <span className="icon"><i className="bi bi-globe-americas" aria-hidden /></span>
          <span className="link-text">Continente</span>
        </NavLink>

        <NavLink to="/paises" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          <span className="icon"><i className="bi bi-flag" aria-hidden /></span>
          <span className="link-text">País</span>
        </NavLink>

        <NavLink to="/mapa" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          <span className="icon"><i className="bi bi-geo-alt-fill" aria-hidden /></span>
          <span className="link-text">Mapa</span>
        </NavLink>

      </nav>

      <footer className="sidebar-footer">
        <span className="icon"><i className="bi bi-c-circle" aria-hidden /></span>
        <span className="link-text">Luana Souza 2025</span>
      </footer>
    </aside>
  );
};

export default Sidebar;