import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const context = useContext(ThemeContext);

  if (!context) return null;

  const { setTheme } = context;

  return (
    <div className="theme-toggle">
      <button onClick={() => setTheme("light")}>Light</button>
      <button onClick={() => setTheme("dark")}>Dark</button>
      <button onClick={() => setTheme("ocean")}>Ocean</button>
    </div>
  );
}