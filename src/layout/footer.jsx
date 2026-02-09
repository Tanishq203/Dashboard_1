import React from "react";

function Footer() {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        background:
          "linear-gradient(125deg, rgba(16, 17, 24, 0.92), rgba(25, 17, 39, 0.9), rgba(14, 23, 33, 0.9))",
        color: "rgba(255,255,255,0.75)",
        fontSize: 13,
      }}
    >
      tanii dashboard
    </div>
  );
}

export default React.memo(Footer);
