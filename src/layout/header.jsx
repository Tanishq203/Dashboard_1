import React from "react";

function Header() {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        background:
          "linear-gradient(125deg, rgba(16, 17, 24, 0.92), rgba(25, 17, 39, 0.9), rgba(14, 23, 33, 0.9))",
        color: "#fff",
        fontWeight: 700,
        letterSpacing: "0.4px",
      }}
    >
      Dashboard
    </div>
  );
}

export default React.memo(Header);
