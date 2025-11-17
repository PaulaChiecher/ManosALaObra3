import { useState } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])

  // Función para agregar una nueva tarea
  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(), // ID único usando timestamp
      text: taskText,
      completed: false,
      createdAt: new Date()
    }
    // Agregamos la nueva tarea al inicio del array (orden cronológico inverso)
    setTasks([newTask, ...tasks])
  }

  // Función para eliminar una tarea
  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  // Función para marcar/desmarcar una tarea como completada
  const toggleTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ))
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📝 Mi Lista de Tareas</h1>
      </header>
      
      <main className="app-main">
        <TaskInput onAddTask={addTask} />
        <TaskList 
          tasks={tasks}
          onDeleteTask={deleteTask}
          onToggleTask={toggleTask}
        />
      </main>
    </div>
  )
}

export default App
