# 📝 Manos a la Obra III - Lista de Tareas (To-Do App)

Aplicación de lista de tareas desarrollada con React y Vite, con una interfaz moderna en tonos rojos y bordós.

## ✨ Funcionalidades Implementadas

### ✅ Stories Completadas

1. **Escribir una Tarea**: Campo de texto donde el usuario puede escribir la descripción de la tarea.

2. **Guardar una Tarea**: Al presionar el botón ADD, la tarea se guarda en la lista (también funciona con la tecla Enter).

3. **Visualizar una Tarea**: Las tareas guardadas se muestran en la lista con su descripción completa.

4. **Orden Cronológico Inverso**: Las tareas más recientes aparecen arriba de la lista.

5. **Eliminar una Tarea**: Cada tarea tiene un botón 🗑️ para eliminarla de la lista.

6. **Tachar una Tarea**: Cada tarea tiene un checkbox que permite marcarla como completada (texto tachado).

7. **Mensaje de Lista Vacía**: Cuando no hay tareas, se muestra un mensaje amigable invitando a agregar la primera tarea.

## 🎨 Diseño

- **Paleta de Colores**: Rojos y bordós (#8B0000, #DC143C, #A52A2A)
- **Interfaz Moderna**: Diseño limpio con gradientes y sombras
- **Responsive**: Adaptable a dispositivos móviles
- **Animaciones**: Transiciones suaves y efectos hover

## 🛠️ Tecnologías

- **React 18**: Biblioteca principal
- **Vite**: Build tool y dev server
- **CSS3**: Estilos con flexbox y animaciones

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

## 📁 Estructura del Proyecto

```
ManosALaObra3/
├── src/
│   ├── components/
│   │   ├── TaskInput.jsx       # Componente de entrada de tareas
│   │   ├── TaskInput.css
│   │   ├── TaskList.jsx        # Componente lista de tareas
│   │   ├── TaskList.css
│   │   ├── TaskItem.jsx        # Componente individual de tarea
│   │   └── TaskItem.css
│   ├── App.jsx                 # Componente principal
│   ├── App.css
│   ├── main.jsx                # Punto de entrada
│   └── index.css               # Estilos globales
├── index.html
├── package.json
└── vite.config.js
```

## 🎯 Componentes

### App
Componente principal que maneja el estado de todas las tareas:
- `tasks`: Array de tareas
- `addTask()`: Agrega una nueva tarea
- `deleteTask()`: Elimina una tarea por ID
- `toggleTask()`: Marca/desmarca una tarea como completada

### TaskInput
Maneja la entrada de nuevas tareas:
- Campo de texto controlado
- Botón ADD para guardar
- Soporte para tecla Enter
- Validación de texto vacío

### TaskList
Muestra la lista de tareas o mensaje si está vacía:
- Renderiza múltiples TaskItem
- Muestra mensaje cuando no hay tareas

### TaskItem
Representa una tarea individual:
- Checkbox para marcar como completada
- Texto que se tacha al completar
- Botón de eliminar con icono 🗑️

## 🚀 Características Técnicas

- **Estado con Hooks**: Uso de `useState` para gestión del estado
- **Props**: Comunicación entre componentes
- **Event Handlers**: Manejo de eventos de usuario
- **Renderizado Condicional**: Muestra u oculta elementos según el estado
- **Keys en Listas**: IDs únicos usando timestamps
- **CSS Modular**: Archivo CSS por componente

## 👨‍💻 Autor

Paula - Programación Web - Tercer Año

---

Desarrollado como parte del curso de Programación Web 🎓
