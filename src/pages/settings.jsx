import { useState } from "react";
import DashboardLayout from "../Layouts/DashboardLaydout";
import {
  FiBell,
  FiLock,
  FiMonitor,
} from "react-icons/fi";

function Settings() {
  const [settings, setSettings] = useState({
    theme: "dark",
    accent: "blue",
    compactMode: false,

    taskReminders: true,
    dailySummary: true,
    weeklyReport: false,
    browserNotifications: true,
    emailNotifications: false,

    twoFactor: false,
    rememberLogin: true,
  });

  const handleCheckbox = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.checked,
    });
  };

  const saveSettings = () => {
    localStorage.setItem(
      "settings",
      JSON.stringify(settings)
    );

    alert("✓ Settings saved successfully");
  };

  return (
    <DashboardLayout>
      <div className="text-white max-w-full">

        <h1 className="text-4xl font-bold mb-8">
          Settings
        </h1>

        {/* Appearance */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-3">
            <FiMonitor className="text-blue-400 text-xl" />
            Appearance
          </h2>

          <p className="text-slate-400 mb-3">
            Theme
          </p>

          <div className="flex gap-4 mb-6">
            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  theme: "light",
                })
              }
              className={`px-4 py-2 rounded-xl border ${
                settings.theme === "light"
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-700"
              }`}
            >
              ☀️ Light
            </button>

            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  theme: "dark",
                })
              }
              className={`px-4 py-2 rounded-xl border ${
                settings.theme === "dark"
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-700"
              }`}
            >
              🌙 Dark
            </button>

            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  theme: "system",
                })
              }
              className={`px-4 py-2 rounded-xl border ${
                settings.theme === "system"
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-700"
              }`}
            >
              💻 System
            </button>
          </div>

          <p className="text-slate-400 mb-3">
            Accent Color
          </p>

          <div className="flex gap-3 mb-6">
            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  accent: "blue",
                })
              }
              className={`
                w-10 h-10 rounded-full bg-blue-500
                ${
                  settings.accent === "blue"
                    ? "ring-4 ring-white"
                    : ""
                }
              `}
            />

            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  accent: "purple",
                })
              }
              className={`
                w-10 h-10 rounded-full bg-purple-500
                ${
                  settings.accent === "purple"
                    ? "ring-4 ring-white"
                    : ""
                }
              `}
            />

            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  accent: "green",
                })
              }
              className={`
                w-10 h-10 rounded-full bg-green-500
                ${
                  settings.accent === "green"
                    ? "ring-4 ring-white"
                    : ""
                }
              `}
            />

            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  accent: "red",
                })
              }
              className={`
                w-10 h-10 rounded-full bg-red-500
                ${
                  settings.accent === "red"
                    ? "ring-4 ring-white"
                    : ""
                }
              `}
            />
          </div>

          <label className="flex items-center justify-between py-3">
            <span>Enable Compact Layout</span>

            <input
              type="checkbox"
              name="compactMode"
              checked={settings.compactMode}
              onChange={handleCheckbox}
            />
          </label>
        </div>

        {/* Notifications */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-3">
            <FiBell className="text-yellow-400 text-xl" />
            Notifications
          </h2>

          <div>
            <label className="flex items-center justify-between py-3 border-b border-slate-800">
              <span>Task Due Reminders</span>

              <input
                type="checkbox"
                name="taskReminders"
                checked={settings.taskReminders}
                onChange={handleCheckbox}
              />
            </label>

            <label className="flex items-center justify-between py-3 border-b border-slate-800">
              <span>Daily Summary</span>

              <input
                type="checkbox"
                name="dailySummary"
                checked={settings.dailySummary}
                onChange={handleCheckbox}
              />
            </label>

            <label className="flex items-center justify-between py-3 border-b border-slate-800">
              <span>Weekly Report</span>

              <input
                type="checkbox"
                name="weeklyReport"
                checked={settings.weeklyReport}
                onChange={handleCheckbox}
              />
            </label>

            <label className="flex items-center justify-between py-3 border-b border-slate-800">
              <span>Browser Notifications</span>

              <input
                type="checkbox"
                name="browserNotifications"
                checked={settings.browserNotifications}
                onChange={handleCheckbox}
              />
            </label>

            <label className="flex items-center justify-between py-3">
              <span>Email Notifications</span>

              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleCheckbox}
              />
            </label>
          </div>
        </div>

        {/* Security */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-3">
            <FiLock className="text-red-400 text-xl" />
            Security
          </h2>

          <div>
            <label className="flex items-center justify-between py-3 border-b border-slate-800">
              <span>Two Factor Authentication</span>

              <input
                type="checkbox"
                name="twoFactor"
                checked={settings.twoFactor}
                onChange={handleCheckbox}
              />
            </label>

            <label className="flex items-center justify-between py-3">
              <span>Remember Login</span>

              <input
                type="checkbox"
                name="rememberLogin"
                checked={settings.rememberLogin}
                onChange={handleCheckbox}
              />
            </label>
          </div>

          <button
            onClick={saveSettings}
            className="
              mt-6
              bg-blue-600
              hover:bg-blue-700
              px-6
              py-3
              rounded-xl
              font-medium
              transition
            "
          >
            Save Settings
          </button>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default Settings;