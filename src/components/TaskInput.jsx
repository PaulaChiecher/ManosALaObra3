import { useState } from 'react'
import './TaskInput.css'

function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState('')

  // Maneja el cambio en el campo de texto
  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  // Maneja el clic en el botón ADD
  const handleAddClick = () => {
    // Solo agregar si hay texto (no está vacío o solo espacios)
    if (inputValue.trim() !== '') {
      onAddTask(inputValue.trim())
      setInputValue('') // Limpiar el campo después de agregar
    }
  }

  // Maneja la tecla Enter en el campo de texto
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddClick()
    }
  }

  return (
    <div className="task-input-container">
      <input
        type="text"
        className="task-input"
        placeholder="Escribe una nueva tarea..."
        value={inputValue}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
      />
      <button 
        className="add-button"
        onClick={handleAddClick}
      >
        ADD
      </button>
    </div>
  )
}

export default TaskInput
