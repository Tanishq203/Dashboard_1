import React, { useEffect, useState } from "react";

function ForgotPassword() {
  const fullText = "This_page_is_under_construction";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setTypedText(fullText.slice(0, index));

      if (index >= fullText.length) {
        clearInterval(timer);
      }
    }, 160);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h2
        style={{
          margin: 0,
          color: "#fff",
          letterSpacing: "0.4px",
          fontWeight: 600,
        }}
      >
        {typedText}
        <span
          style={{
            marginLeft: 2,
            opacity: 0.9,
            animation: "blinkCursor 2s steps(1) infinite",
          }}
        >
          _
        </span>
      </h2>
      <style>
        {`
          @keyframes blinkCursor {
            0%, 50% { opacity: 0.5; }
            50.01%, 100% { opacity: 0; }
          }
        `}
      </style>
    </div>
  );
}

export default ForgotPassword;
