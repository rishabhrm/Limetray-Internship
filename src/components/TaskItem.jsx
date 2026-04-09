import React, { useState } from 'react'

function TaskItem({ task, onToggle, onDelete, provided }) {
  const [isRemoving, setIsRemoving] = useState(false)

  function handleDelete() {
    setIsRemoving(true)
    setTimeout(() => {
      onDelete(task.id)
    }, 300)
  }

  return (
    <div
      className={`task-item ${task.completed ? 'completed' : ''} ${isRemoving ? 'removing' : ''}`}
      ref={provided ? provided.innerRef : null}
      {...(provided ? provided.draggableProps : {})}
      {...(provided ? provided.dragHandleProps : {})}
    >
      <span className='task-text'>{task.text}</span>

      <div className='task-actions'>
        <button onClick={() => onToggle(task.id)}>
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  )
}

export default React.memo(TaskItem)