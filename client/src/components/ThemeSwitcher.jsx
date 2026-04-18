import React from "react";
import { motion } from "framer-motion";

export default function ThemeSwitcher({ theme, setTheme, themes }) {
  return (
    <motion.div
      className="theme-switcher"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        background: "rgba(8, 20, 14, 0.92)",
        color: "#f4efe2",
        borderColor: "rgba(255,255,255,0.08)"
      }}
    >
      <label className="label">Theme Mood</label>
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className="theme-select themed-select"
        style={{ color: "#f4efe2", background: "#1a241f" }}
      >
        <option value="forest">{themes.forest.name}</option>
        <option value="autumn">{themes.autumn.name}</option>
        <option value="mist">{themes.mist.name}</option>
      </select>
    </motion.div>
  );
}