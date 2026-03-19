// Datos iniciales (se cargarán de localStorage si existen)
let tasks = JSON.parse(localStorage.getItem('python_tasks')) || [
    {id: 1, title: "Aprender Flask", description: "Estudiar el framework web Flask para Python.", status: "Completada", priority: "Alta"},
    {id: 2, title: "Dominar List Comprehensions", description: "Practicar la creación de listas de forma eficiente.", status: "En Progreso", priority: "Media"},
    {id: 3, title: "Explorar Pandas", description: "Analizar datos con la librería Pandas.", status: "Pendiente", priority: "Baja"},
    {id: 4, title: "Configurar Entorno Virtual", description: "Aprender a usar venv para aislar dependencias.", status: "Completada", priority: "Alta"},
    {id: 5, title: "Decoradores en Python", description: "Entender cómo funcionan los decoradores y cuándo usarlos.", status: "Pendiente", priority: "Media"}
];

// Elementos del DOM
const tasksList = document.getElementById('tasks-list');
const totalTasksEl = document.getElementById('total-tasks');
const completedTasksEl = document.getElementById('completed-tasks');
const pendingTasksEl = document.getElementById('pending-tasks');
const statusFilter = document.getElementById('status-filter');
const addTaskBtn = document.getElementById('add-task-btn');

// Elementos del Modal
const taskModal = document.getElementById('task-modal');
const taskForm = document.getElementById('task-form');
const modalTitle = document.getElementById('modal-title');
const taskIdInput = document.getElementById('task-id');
const taskTitleInput = document.getElementById('task-title');
const taskDescInput = document.getElementById('task-desc');
const taskPriorityInput = document.getElementById('task-priority');
const taskStatusInput = document.getElementById('task-status');
const closeModalBtns = document.querySelectorAll('.close-modal');

// Guardar en localStorage
function saveToLocalStorage() {
    localStorage.setItem('python_tasks', JSON.stringify(tasks));
}

// Función para renderizar las tareas
function renderTasks(filter = 'all') {
    tasksList.innerHTML = '';
    
    const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);
    
    if (filteredTasks.length === 0) {
        tasksList.innerHTML = '<div class="no-tasks">No hay tareas que mostrar.</div>';
    }

    filteredTasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        
        const statusClass = task.status.toLowerCase().replace(/ /g, '-');
        const priorityClass = task.priority.toLowerCase();
        
        taskItem.innerHTML = `
            <div class="task-status-indicator status-${statusClass}"></div>
            <div class="task-content">
                <div class="task-main">
                    <h3>${task.title}</h3>
                    <p>${task.description || 'Sin descripción'}</p>
                </div>
                <div class="task-meta">
                    <span class="badge badge-priority-${priorityClass}">${task.priority}</span>
                    <span class="badge badge-status-${statusClass}">${task.status}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="btn-icon" title="Editar" onclick="openEditModal(${task.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-icon btn-delete" title="Eliminar" onclick="deleteTask(${task.id})"><i class="fas fa-trash"></i></button>
            </div>
        `;
        tasksList.appendChild(taskItem);
    });
    
    updateStats();
}

// Función para actualizar estadísticas
function updateStats() {
    totalTasksEl.textContent = tasks.length;
    completedTasksEl.textContent = tasks.filter(t => t.status === 'Completada').length;
    pendingTasksEl.textContent = tasks.filter(t => t.status === 'Pendiente').length;
}

// Abrir modal para nueva tarea
addTaskBtn.onclick = () => {
    modalTitle.textContent = 'Nueva Tarea';
    taskForm.reset();
    taskIdInput.value = '';
    taskModal.style.display = 'block';
};

// Abrir modal para editar
window.openEditModal = function(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        modalTitle.textContent = 'Editar Tarea';
        taskIdInput.value = task.id;
        taskTitleInput.value = task.title;
        taskDescInput.value = task.description;
        taskPriorityInput.value = task.priority;
        taskStatusInput.value = task.status;
        taskModal.style.display = 'block';
    }
};

// Cerrar modal
closeModalBtns.forEach(btn => {
    btn.onclick = () => {
        taskModal.style.display = 'none';
    };
});

window.onclick = (event) => {
    if (event.target == taskModal) {
        taskModal.style.display = 'none';
    }
};

// Manejar envío del formulario (Crear/Editar)
taskForm.onsubmit = (e) => {
    e.preventDefault();
    
    const id = taskIdInput.value;
    const taskData = {
        title: taskTitleInput.value,
        description: taskDescInput.value,
        priority: taskPriorityInput.value,
        status: taskStatusInput.value
    };

    if (id) {
        // Editar existente
        const index = tasks.findIndex(t => t.id == id);
        tasks[index] = { ...tasks[index], ...taskData };
    } else {
        // Crear nueva
        const newTask = {
            id: Date.now(),
            ...taskData
        };
        tasks.push(newTask);
    }

    saveToLocalStorage();
    renderTasks(statusFilter.value);
    taskModal.style.display = 'none';
};

// Función para eliminar tarea
window.deleteTask = function(id) {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveToLocalStorage();
        renderTasks(statusFilter.value);
    }
};

// Filtro de estado
statusFilter.addEventListener('change', (e) => {
    renderTasks(e.target.value);
});

// Renderizado inicial
renderTasks();
