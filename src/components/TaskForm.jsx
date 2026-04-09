import { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

function TaskForm() {
  const [taskText, setTaskText] = useState("");
  const [error, setError] = useState("");
  const { addTask } = useTaskContext();

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = addTask(taskText);

    if (!success) {
      setError("Task cannot be empty.");
      return;
    }

    setTaskText("");
    setError("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a task"
        value={taskText}
        onChange={(e) => {
          setTaskText(e.target.value);
          if (error) setError("");
        }}
        className="task-input"
      />
      <button type="submit" className="add-btn">
        Add
      </button>

      {error && <p className="error-text">{error}</p>}
    </form>
  );
}

export default TaskForm;