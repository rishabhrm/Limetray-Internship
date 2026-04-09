import { useTaskContext } from "../context/TaskContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTaskContext();

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>
  );
}

export default ThemeToggle;