export const defaultSettings = {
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
};

export const getSavedSettings = () => {
  try {
    const savedSettings = JSON.parse(
      localStorage.getItem("settings") || "{}"
    );

    return {
      ...defaultSettings,
      ...savedSettings,
    };
  } catch {
    return defaultSettings;
  }
};

export const getResolvedTheme = (theme) => {
  if (theme !== "system") {
    return theme;
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
};

export const saveAppSettings = (settings) => {
  localStorage.setItem("settings", JSON.stringify(settings));
};

export const applyAppSettings = (settings) => {
  const root = document.documentElement;
  const resolvedTheme = getResolvedTheme(settings.theme);

  root.dataset.theme = resolvedTheme;
  root.dataset.themeMode = settings.theme;
  root.dataset.accent = settings.accent;
  root.classList.toggle("app-compact", settings.compactMode);
  root.classList.toggle("theme-light", resolvedTheme === "light");
  root.classList.toggle("theme-dark", resolvedTheme === "dark");
};
