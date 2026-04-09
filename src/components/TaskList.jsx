import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { useTaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";

function TaskList() {
  const { filteredTasks, toggleTask, deleteTask, reorderTasks } = useTaskContext();

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    reorderTasks(result.source.index, result.destination.index);
  };

  if (filteredTasks.length === 0) {
    return <p className="empty-text">No tasks found.</p>;
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="taskList">
        {(provided) => (
          <div
            className="task-list"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {filteredTasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided) => (
                  <TaskItem
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                    provided={provided}
                  />
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}

export default TaskList;