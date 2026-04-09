import { useTaskContext } from "./context/TaskContext";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const { theme } = useTaskContext();

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <div className="top-bar">
          <h1>Task Manager</h1>
          <ThemeToggle />
        </div>

        <TaskForm />
        <FilterBar />
        <TaskList />
      </div>
    </div>
  );
}

export default App;