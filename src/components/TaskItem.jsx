import './TaskItem.css'

function TaskItem({ task, onDelete, onToggle }) {
  // Maneja el clic en el checkbox
  const handleCheckboxChange = () => {
    onToggle(task.id)
  }

  // Maneja el clic en el botón de eliminar
  const handleDeleteClick = () => {
    onDelete(task.id)
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={handleCheckboxChange}
        />
        <span className="task-text">
          {task.text}
        </span>
      </div>
      <button
        className="delete-button"
        onClick={handleDeleteClick}
        title="Eliminar tarea"
      >
        🗑️
      </button>
    </div>
  )
}

export default TaskItem
