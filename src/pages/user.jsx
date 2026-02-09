import React from "react";

function User() {
  return (
    <div
      style={{
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 12,
        padding: 20,
        background:
          "linear-gradient(125deg, rgba(16, 17, 24, 0.9), rgba(25, 17, 39, 0.88), rgba(14, 23, 33, 0.88))",
        color: "#fff",
      }}
    >
      user page
    </div>
  );
}

export default React.memo(User);
