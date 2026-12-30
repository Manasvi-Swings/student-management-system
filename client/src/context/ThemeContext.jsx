import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

// theme can be 'light', 'dark' or 'system' (system follows the computer setting)
const getSavedTheme = () => {
  try {
    return localStorage.getItem('theme') || 'system';
  } catch {
    return 'system';
  }
};

const systemQuery = window.matchMedia('(prefers-color-scheme: dark)');

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getSavedTheme);
  const [systemDark, setSystemDark] = useState(systemQuery.matches);

  // follow the computer setting when it changes
  useEffect(() => {
    const onChange = e => setSystemDark(e.matches);
    systemQuery.addEventListener('change', onChange);
    return () => systemQuery.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // storage can be blocked, the theme still works for this visit
    }
  }, [theme, resolvedTheme]);

  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
