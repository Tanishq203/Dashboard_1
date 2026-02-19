import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";

const Login = lazy(() => import("./login"));
const ForgotPassword = lazy(() => import("./forgot_Password"));
const Header = lazy(() => import("./layout/header"));
const Footer = lazy(() => import("./layout/footer"));
const Sidebar = lazy(() => import("./layout/sidebar"));
const Home = lazy(() => import("./pages/home"));
const Setting = lazy(() => import("./pages/setting"));
const User = lazy(() => import("./pages/user"));

const HEADER_HEIGHT = 60;
const FOOTER_HEIGHT = 50;
const APP_BG =
  "radial-gradient(circle at top right, rgba(130, 106, 236, 0.16), transparent 40%), radial-gradient(circle at bottom left, rgba(0, 213, 255, 0.10), transparent 45%), #111111";

function getSafeStorage() {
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
}

function clearAuth() {
  const storage = getSafeStorage();
  if (!storage) return;
  storage.removeItem("token");
  storage.removeItem("tokenExpiry");
  storage.removeItem("refreshToken");
}

function isTokenValid() {
  const storage = getSafeStorage();
  if (!storage) return false;
  const token = storage.getItem("token");
  const expiryRaw = storage.getItem("tokenExpiry");
  const expiry = Number(expiryRaw);

  if (!token || !Number.isFinite(expiry) || Date.now() >= expiry) {
    clearAuth();
    return false;
  }

  return true;
}

function ScreenFallback() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: APP_BG,
        color: "#fff",
      }}
    >
      Loading...
    </div>
  );
}

function RequireAuth() {
  return isTokenValid() ? <Outlet /> : <Navigate to="/login" replace />;
}

// Decide login vs home on root
function RootRedirect() {
  return <Navigate to={isTokenValid() ? "/home" : "/login"} replace />;
}

function AppLayout() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: APP_BG,
        color: "#fff",
      }}
    >
      {/* Header */}
      <div
        style={{
          height: HEADER_HEIGHT,
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <Header />
      </div>

      {/* Main body */}
      <div
        style={{
          flex: 1,
          display: "flex",
          minHeight: `calc(100vh - ${HEADER_HEIGHT + FOOTER_HEIGHT}px)`,
        }}
      >
        {/* Sidebar */}
        <div
          style={{
            width: 240,
            position: "sticky",
            top: HEADER_HEIGHT,
            height: `calc(100vh - ${HEADER_HEIGHT}px)`,
            overflowY: "auto",
            borderRight: "1px solid rgba(255,255,255,0.08)",
            background:
              "linear-gradient(125deg, rgba(16, 17, 24, 0.85), rgba(25, 17, 39, 0.84), rgba(14, 23, 33, 0.84))",
          }}
        >
          <Sidebar />
        </div>

        {/* Page content */}
        <div
          style={{
            flex: 1,
            padding: 20,
            overflowY: "auto",
            color: "#fff",
          }}
        >
          <Outlet />
        </div>
      </div>

      {/* Footer */}
      <div style={{ height: FOOTER_HEIGHT }}>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<ScreenFallback />}>
      <Routes>
        {/* Root */}
        <Route path="/" element={<RootRedirect />} />

        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected */}
        <Route element={<RequireAuth />}>
          <Route element={<AppLayout />}>
            <Route path="/home" element={<Home />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/user" element={<User />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
