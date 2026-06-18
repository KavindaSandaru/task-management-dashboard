import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Help from "./pages/Help";
import CreateTask from "./pages/CreateTask";
import Calendar from "./pages/Calender";
import Account from "./pages/Account";
import Settings from "./pages/settings";
import {
  applyAppSettings,
  getSavedSettings,
} from "./utils/appSettings";

function App() {

  const [searchTerm, setSearchTerm] =
  useState("");

  useEffect(() => {
    const syncSettings = () => {
      applyAppSettings(getSavedSettings());
    };

    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: light)"
    );

    syncSettings();
    mediaQuery.addEventListener("change", syncSettings);

    return () => {
      mediaQuery.removeEventListener("change", syncSettings);
    };
  }, []);

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
    </ProtectedRoute>
  }
/>

        <Route
  path="/create-task"
  element={
    <ProtectedRoute>
      <CreateTask />
    </ProtectedRoute>
  }
/>

      <Route
  path="/calendar"
  element={
    <ProtectedRoute>
      <Calendar />
    </ProtectedRoute>
  }
/>

        <Route
          path="/help"
          element={
            <ProtectedRoute>
              <Help />
            </ProtectedRoute>
          }
        />

        <Route
  path="/account"
  element={
    <ProtectedRoute>
      <Account />
    </ProtectedRoute>
  }
/>

<Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;
