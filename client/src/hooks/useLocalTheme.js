import { useEffect, useState } from "react";

export function useLocalTheme() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "forest");

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return [theme, setTheme];
}