import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shake, setShake] = useState({
    firstName: false,
    lastName: false,
    password: false,
  });
  const [focusField, setFocusField] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    password: "",
  });

  const trimmedFirst = form.firstName.trim();
  const trimmedLast = form.lastName.trim();
  const fullName = `${trimmedFirst} ${trimmedLast}`.trim();
  const isFirstFloating = focusField === "firstName" || Boolean(form.firstName);
  const isLastFloating = focusField === "lastName" || Boolean(form.lastName);
  const isPasswordFloating = focusField === "password" || Boolean(form.password);
  const canSubmit = Boolean(trimmedFirst && trimmedLast && form.password);
  const passwordScore = Math.min(form.password.length, 12);
  const passwordPercent = Math.round((passwordScore / 12) * 100);
  const passwordColor =
    passwordPercent >= 75 ? "#31d0aa" : passwordPercent >= 40 ? "#ffd166" : "#ff6b6b";

  const getSafeStorage = () => {
    if (typeof window === "undefined") return null;
    try {
      const storage = window.localStorage;
      const testKey = "__storage_test__";
      storage.setItem(testKey, "1");
      storage.removeItem(testKey);
      return storage;
    } catch {
      return null;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Clear only that field's error while typing.
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    if (isSubmitting) return;
    if (!canSubmit) return;

    const expectedFirst = "Tanishq";
    const expectedLast = "Thakre";
    const expectedPass = "123456789";

    const f = form.firstName.trim();
    const l = form.lastName.trim();
    const p = form.password;

    const newErrors = { firstName: "", lastName: "", password: "" };

    // Exact match (case-sensitive). If you want case-insensitive, tell me.
    if (f !== expectedFirst) newErrors.firstName = "First name is incorrect";
    if (l !== expectedLast) newErrors.lastName = "Last name is incorrect";
    if (p !== expectedPass) newErrors.password = "Password is incorrect";

    setErrors(newErrors);
    setShake({
      firstName: Boolean(newErrors.firstName),
      lastName: Boolean(newErrors.lastName),
      password: Boolean(newErrors.password),
    });
    setTimeout(
      () => setShake({ firstName: false, lastName: false, password: false }),
      380
    );

    if (newErrors.firstName || newErrors.lastName || newErrors.password) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setAuthWithExpiry("true"); // later: setAuthWithExpiry(res.data.access_token)

      // Optional: schedule auto-clear even if user stays on /home
      const storage = getSafeStorage();
      const expiry = Number(storage?.getItem("tokenExpiry"));
      const msLeft = expiry - Date.now();

      if (typeof window !== "undefined") {
        window.__logoutTimer && clearTimeout(window.__logoutTimer);
        if (Number.isFinite(expiry)) {
          window.__logoutTimer = setTimeout(() => {
            const safeStorage = getSafeStorage();
            safeStorage?.removeItem("token");
            safeStorage?.removeItem("tokenExpiry");
            // if you also use refreshToken later, remove it too
            safeStorage?.removeItem("refreshToken");
            window.location.href = "/login"; // force redirect
          }, Math.max(0, msLeft));
        }
      }

      navigate("/home", { replace: true });
    }, 650);

  };

  const ONE_MIN = 1 * 60 * 1000;

  const setAuthWithExpiry = (tokenValue) => {
    const storage = getSafeStorage();
    if (!storage) return;
    const expiry = Date.now() + ONE_MIN;
    storage.setItem("token", tokenValue); // "true" (dummy) or JWT later
    storage.setItem("tokenExpiry", String(expiry)); // timestamp
  };


  const inputStyle = (fieldName, hasError) => ({
    padding: "10px",
    borderRadius: "6px",
    border:
      hasError && focusField !== fieldName
        ? "1px solid #ff4d4f"
        : focusField === fieldName
          ? "1px solid #826aec"
          : "1px solid #444",
    outline: "none",
    backgroundColor: "#171717",
    color: "#fff",
    transition: "all 180ms ease",
    boxShadow:
      focusField === fieldName ? "0 0 0 3px rgba(130, 106, 236, 0.22)" : "none",
    animation: shake[fieldName] ? "fieldShake 320ms ease-in-out" : "none",
  });

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(circle at top right, rgba(130, 106, 236, 0.16), transparent 40%), radial-gradient(circle at bottom left, rgba(0, 213, 255, 0.10), transparent 45%), #111111",
      }}
    >
      <style>
        {`
          @keyframes cardIn {
            from { opacity: 0; transform: translateY(18px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes fieldShake {
            0% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            50% { transform: translateX(5px); }
            75% { transform: translateX(-4px); }
            100% { transform: translateX(0); }
          }
          @keyframes spinner {
            to { transform: rotate(360deg); }
          }
          @keyframes glowPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(130, 106, 236, 0.35); }
            50% { box-shadow: 0 0 0 8px rgba(130, 106, 236, 0); }
          }
          @keyframes badgeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          @keyframes borderSweep {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes cardShift {
            0% { background-position: 0% 50%, 0% 0%; }
            50% { background-position: 100% 50%, 100% 100%; }
            100% { background-position: 0% 50%, 0% 0%; }
          }
          @keyframes blobFloatA {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(18px, -14px) scale(1.08); }
          }
          @keyframes blobFloatB {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(-16px, 12px) scale(1.06); }
          }
        `}
      </style>

      <form
        onSubmit={handleLogin}
        style={{
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
          padding: "32px",
          width: "360px",
          minHeight: "340px",
          borderRadius: "12px",
          border: "1px solid rgba(118, 128, 190, 0.28)",
          background:
            "linear-gradient(125deg, rgba(16, 17, 24, 0.97), rgba(25, 17, 39, 0.95), rgba(14, 23, 33, 0.95)), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 10px)",
          backgroundSize: "240% 240%, 160% 160%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "10px",
          boxShadow:
            "0 20px 60px rgba(0, 0, 0, 0.55), 0 0 34px rgba(91, 74, 170, 0.2), inset 0 0 16px rgba(255, 255, 255, 0.025)",
          animation: "cardIn 420ms ease-out, cardShift 12s ease-in-out infinite",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 130,
            height: 130,
            borderRadius: "50%",
            top: -40,
            right: -28,
            background: "radial-gradient(circle, rgba(99,128,255,0.24), rgba(99,128,255,0))",
            filter: "blur(2px)",
            animation: "blobFloatA 6.2s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 150,
            height: 150,
            borderRadius: "50%",
            bottom: -58,
            left: -36,
            background: "radial-gradient(circle, rgba(121,84,190,0.26), rgba(121,84,190,0))",
            filter: "blur(2px)",
            animation: "blobFloatB 7.1s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.1) 45%, transparent 62%)",
            transform: "translateX(-120%)",
            animation: "shimmer 4.5s linear infinite",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "12px",
            padding: "1px",
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 120deg, rgba(130, 106, 236, 1) 162deg, rgba(142, 220, 255, 1) 182deg, transparent 222deg, transparent 360deg)",
            animation: "borderSweep 2.4s linear infinite",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            pointerEvents: "none",
            zIndex: 3,
            boxShadow:
              "0 0 20px rgba(130, 106, 236, 0.55), 0 0 36px rgba(142, 220, 255, 0.3)",
          }}
        />

        <h2 style={{ color: "#fff", marginBottom: "10px", letterSpacing: "0.5px" }}>
          Login
        </h2>

        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "10px",
            padding: "10px",
            marginBottom: "4px",
            animation: "badgeIn 320ms ease-out",
          }}
        >
          <div style={{ color: "#8edcff", fontSize: 12, marginBottom: 4 }}>Live preview</div>
          <div style={{ color: "#fff", fontSize: 15, fontWeight: 700 }}>
            {fullName || "Type your name..."}
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <span
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 16,
              opacity: focusField === "firstName" ? 1 : 0.7,
              transition: "opacity 160ms ease",
            }}
          >
            👤
          </span>
          <input
            name="firstName"
            placeholder=" "
            value={form.firstName}
            onChange={handleChange}
            onFocus={() => setFocusField("firstName")}
            onBlur={() => setFocusField("")}
            style={{ ...inputStyle("firstName", Boolean(errors.firstName)), paddingLeft: "36px" }}
          />
          <label
            style={{
              position: "absolute",
              left: 36,
              top: isFirstFloating ? "-8px" : "50%",
              transform: isFirstFloating ? "translateY(0)" : "translateY(-50%)",
              fontSize: isFirstFloating ? 11 : 13,
              color: focusField === "firstName" ? "#8edcff" : "#a0a0a0",
              background: isFirstFloating ? "#222222" : "transparent",
              padding: isFirstFloating ? "0 4px" : "0",
              transition: "all 180ms ease",
              pointerEvents: "none",
            }}
          >
            First name
          </label>
        </div>
        {errors.firstName && (
          <div style={{ color: "red", fontSize: 13 }}>{errors.firstName}</div>
        )}

        <div style={{ position: "relative" }}>
          <span
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 16,
              opacity: focusField === "lastName" ? 1 : 0.7,
              transition: "opacity 160ms ease",
            }}
          >
            🪪
          </span>
          <input
            name="lastName"
            placeholder=" "
            value={form.lastName}
            onChange={handleChange}
            onFocus={() => setFocusField("lastName")}
            onBlur={() => setFocusField("")}
            style={{ ...inputStyle("lastName", Boolean(errors.lastName)), paddingLeft: "36px" }}
          />
          <label
            style={{
              position: "absolute",
              left: 36,
              top: isLastFloating ? "-8px" : "50%",
              transform: isLastFloating ? "translateY(0)" : "translateY(-50%)",
              fontSize: isLastFloating ? 11 : 13,
              color: focusField === "lastName" ? "#8edcff" : "#a0a0a0",
              background: isLastFloating ? "#222222" : "transparent",
              padding: isLastFloating ? "0 4px" : "0",
              transition: "all 180ms ease",
              pointerEvents: "none",
            }}
          >
            Last name
          </label>
        </div>
        {errors.lastName && (
          <div style={{ color: "red", fontSize: 13 }}>{errors.lastName}</div>
        )}

        <div style={{ position: "relative" }}>
          <span
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 16,
              opacity: focusField === "password" ? 1 : 0.7,
              transition: "opacity 160ms ease",
            }}
          >
            🔒
          </span>
          <input
            name="password"
            type="password"
            placeholder=" "
            value={form.password}
            onChange={handleChange}
            onFocus={() => setFocusField("password")}
            onBlur={() => setFocusField("")}
            style={{ ...inputStyle("password", Boolean(errors.password)), paddingLeft: "36px" }}
          />
          <label
            style={{
              position: "absolute",
              left: 36,
              top: isPasswordFloating ? "-8px" : "50%",
              transform: isPasswordFloating ? "translateY(0)" : "translateY(-50%)",
              fontSize: isPasswordFloating ? 11 : 13,
              color: focusField === "password" ? "#8edcff" : "#a0a0a0",
              background: isPasswordFloating ? "#222222" : "transparent",
              padding: isPasswordFloating ? "0 4px" : "0",
              transition: "all 180ms ease",
              pointerEvents: "none",
            }}
          >
            Password
          </label>
        </div>
        <div
          style={{
            height: 6,
            borderRadius: 999,
            background: "rgba(255,255,255,0.12)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${passwordPercent}%`,
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${passwordColor}, #8edcff, ${passwordColor})`,
              backgroundSize: "200% 100%",
              animation: form.password ? "shimmer 1.6s linear infinite" : "none",
              transition: "width 220ms ease",
            }}
          />
        </div>
        {form.password && (
          <div style={{ color: passwordColor, fontSize: 12, textAlign: "left" }}>
            Password strength:{" "}
            {passwordPercent >= 75 ? "Strong" : passwordPercent >= 40 ? "Medium" : "Weak"}
          </div>
        )}
        {errors.password && (
          <div style={{ color: "red", fontSize: 13 }}>{errors.password}</div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 8,
            fontSize: 11,
            color: "#b9b9b9",
          }}
        >
          <span style={{ color: trimmedFirst ? "#31d0aa" : "#b9b9b9" }}>
            {trimmedFirst ? "✓" : "•"} first name
          </span>
          <span style={{ color: trimmedLast ? "#31d0aa" : "#b9b9b9" }}>
            {trimmedLast ? "✓" : "•"} last name
          </span>
          <span style={{ color: form.password ? "#31d0aa" : "#b9b9b9" }}>
            {form.password ? "✓" : "•"} password
          </span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !canSubmit}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "none",
            cursor: isSubmitting || !canSubmit ? "not-allowed" : "pointer",
            marginTop: "6px",
            background: "linear-gradient(90deg, #826aec, #5da8ff)",
            color: "#fff",
            fontWeight: 600,
            transition: "transform 140ms ease, filter 140ms ease, opacity 140ms ease",
            transform: isSubmitting ? "scale(0.98)" : "scale(1)",
            filter: isSubmitting || !canSubmit ? "brightness(0.92)" : "brightness(1)",
            opacity: isSubmitting || !canSubmit ? 0.9 : 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            animation: !isSubmitting ? "glowPulse 2.1s ease-in-out infinite" : "none",
          }}
        >
          {isSubmitting ? (
            <>
              <span
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  border: "2px solid rgba(255, 255, 255, 0.45)",
                  borderTopColor: "#fff",
                  animation: "spinner 600ms linear infinite",
                }}
              />
              Signing in...
            </>
          ) : (
            "Login"
          )}
        </button>
        <button
          type="button"
          onClick={() => navigate("/forgot-password")}
          style={{
            marginTop: "4px",
            border: "none",
            background: "transparent",
            color: "#8edcff",
            fontSize: 12,
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          Forgot password?
        </button>
      </form>
    </div>
  );
}

export default Login;
