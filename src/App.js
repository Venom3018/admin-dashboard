import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Settings from "./pages/Settings";

import PrivateRoute from "./components/PrivateRoute";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import SplashScreen from "./components/SplashScreen";

import { hideSplash } from "./features/ui/uiSlice";
import { hydrateFromStorage } from "./features/auth/authSlice";

function AppShell() {
  const dispatch = useDispatch();
  const showSplash = useSelector((s) => s.ui.splash);

  useEffect(() => {
    dispatch(hydrateFromStorage());
    const t = setTimeout(() => dispatch(hideSplash()), 1200);
    return () => clearTimeout(t);
  }, [dispatch]);

  return (
    <>
      {showSplash && <SplashScreen />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/*"
          element={
            <PrivateRoute>
              <div className="d-flex">
                <Sidebar />
                <div className="flex-grow-1">
                  <Navbar />
                  <div className="p-4">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/users" element={<Users />} />
                      <Route path="/settings" element={<Settings />} />
                    </Routes>
                  </div>
                </div>
              </div>
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}
