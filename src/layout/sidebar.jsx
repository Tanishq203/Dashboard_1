import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const baseLinkStyle = {
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.04)",
    color: "#fff",
    transition: "all 160ms ease",
  };

  const linkStyle = ({ isActive }) => ({
    ...baseLinkStyle,
    background: isActive ? "rgba(130, 106, 236, 0.28)" : baseLinkStyle.background,
    border: isActive ? "1px solid rgba(141, 121, 245, 0.7)" : baseLinkStyle.border,
    boxShadow: isActive ? "0 0 0 2px rgba(130, 106, 236, 0.22)" : "none",
    color: isActive ? "#ffffff" : baseLinkStyle.color,
  });

  return (
    <div style={{ padding: 16 }}>
      <h3 style={{ marginTop: 0, color: "#fff", letterSpacing: "0.3px" }}>Menu</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <NavLink to="/home" style={linkStyle}>Home</NavLink>
        <NavLink to="/user" style={linkStyle}>User</NavLink>
        <NavLink to="/setting" style={linkStyle}>Setting</NavLink>
      </div>
    </div>
  );
}

export default React.memo(Sidebar);
