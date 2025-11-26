// ============================================
// CONFIGURACIÓN DE LA API
// Reemplaza esta URL con tu endpoint de MockAPI
// ============================================

const API_URL = 'https://6926fc5926e7e41498fc718c.mockapi.io/tasks';

// ... resto del código sin cambios

// ============================================
// ELEMENTOS DEL DOM
// ============================================
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// ============================================
// CARGAR TAREAS AL INICIAR
// ============================================
document.addEventListener('DOMContentLoaded', loadTasks);

// ============================================
// FUNCIÓN PARA CARGAR TAREAS DESDE LA API
// ============================================
async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Error al cargar las tareas');
        }
        
        const tasks = await response.json();
        taskList.innerHTML = '';
        
        tasks.forEach(task => {
            createTaskElement(task);
        });
    } catch (error) {
        console.error('Error:', error);
        alert('No se pudieron cargar las tareas. Verifica la URL de MockAPI.');
    }
}

// ============================================
// FUNCIÓN PARA CREAR ELEMENTO DE TAREA EN EL DOM
// ============================================
function createTaskElement(task) {
    const taskItem = document.createElement('div');
    taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
    taskItem.dataset.id = task.id;
    
    taskItem.innerHTML = `
        <div class="task-content">
            <div class="task-text">${task.text}</div>
            <div class="task-label">opcional</div>
        </div>
        <div class="task-buttons">
            <button class="task-btn check-btn" onclick="toggleTask('${task.id}', ${!task.completed})">
                ✓
            </button>
            <button class="task-btn delete-btn" onclick="deleteTask('${task.id}')">
                🗑
            </button>
        </div>
    `;
    
    taskList.appendChild(taskItem);
}

// ============================================
// FUNCIÓN PARA AGREGAR NUEVA TAREA
// ============================================
async function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Por favor escribe una tarea');
        return;
    }
    
    const newTask = {
        text: taskText,
        completed: false
    };
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newTask)
        });
        
        if (!response.ok) {
            throw new Error('Error al agregar la tarea');
        }
        
        const task = await response.json();
        createTaskElement(task);
        taskInput.value = '';
        taskInput.focus();
    } catch (error) {
        console.error('Error:', error);
        alert('No se pudo agregar la tarea. Verifica la URL de MockAPI.');
    }
}

// ============================================
// FUNCIÓN PARA MARCAR/DESMARCAR TAREA
// ============================================
async function toggleTask(id, completed) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed })
        });
        
        if (!response.ok) {
            throw new Error('Error al actualizar la tarea');
        }
        
        const taskItem = document.querySelector(`[data-id="${id}"]`);
        if (completed) {
            taskItem.classList.add('completed');
        } else {
            taskItem.classList.remove('completed');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('No se pudo actualizar la tarea.');
    }
}

// ============================================
// FUNCIÓN PARA ELIMINAR TAREA
// ============================================
async function deleteTask(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Error al eliminar la tarea');
        }
        
        const taskItem = document.querySelector(`[data-id="${id}"]`);
        taskItem.classList.add('removing');
        
        setTimeout(() => {
            taskItem.remove();
        }, 300);
    } catch (error) {
        console.error('Error:', error);
        alert('No se pudo eliminar la tarea.');
    }
}

// ============================================
// EVENT LISTENERS
// ============================================
addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});