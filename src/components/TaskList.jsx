import TaskItem from './TaskItem'
import './TaskList.css'

function TaskList({ tasks, onDeleteTask, onToggleTask }) {
  // Mostrar mensaje cuando no hay tareas
  if (tasks.length === 0) {
    return (
      <div className="task-list-container">
        <div className="empty-message">
          <p>📋 No hay tareas en tu lista</p>
          <p className="empty-subtitle">¡Agrega una nueva tarea para comenzar!</p>
        </div>
      </div>
    )
  }

  // Mostrar la lista de tareas
  return (
    <div className="task-list-container">
      <div className="task-list">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={onDeleteTask}
            onToggle={onToggleTask}
          />
        ))}
      </div>
    </div>
  )
}

export default TaskList
