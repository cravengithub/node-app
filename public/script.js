let todos = [];
let currentFilter = 'all';

const todoTitle = document.getElementById('todoTitle');
const todoDescription = document.getElementById('todoDescription');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');
const pendingCount = document.getElementById('pendingCount');
const filterButtons = document.querySelectorAll('.filter-btn');

// Event listeners
addBtn.addEventListener('click', addTodo);
todoTitle.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        renderTodos();
    });
});

// Load todos on page load
async function loadTodos() {
    try {
        const response = await fetch('/api/todos');
        const data = await response.json();
        if (data.success) {
            todos = data.data;
            renderTodos();
        }
    } catch (error) {
        console.error('Error loading todos:', error);
    }
}

// Add todo
async function addTodo() {
    const title = todoTitle.value.trim();
    const description = todoDescription.value.trim();

    if (!title) {
        alert('Please enter a todo title!');
        return;
    }

    try {
        const response = await fetch('/api/todos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title,
                description
            })
        });

        const data = await response.json();
        if (data.success) {
            todos.push(data.data);
            todoTitle.value = '';
            todoDescription.value = '';
            renderTodos();
            todoTitle.focus();
        } else {
            alert('Error adding todo: ' + data.message);
        }
    } catch (error) {
        console.error('Error adding todo:', error);
        alert('Error adding todo!');
    }
}

// Toggle todo completion
async function toggleTodo(id) {
    try {
        const response = await fetch(`/api/todos/${id}/toggle`, {
            method: 'PATCH'
        });

        const data = await response.json();
        if (data.success) {
            todos = todos.map(t => t.id === id ? data.data : t);
            renderTodos();
        }
    } catch (error) {
        console.error('Error toggling todo:', error);
    }
}

// Delete todo
async function deleteTodo(id) {
    if (!confirm('Are you sure you want to delete this todo?')) return;

    try {
        const response = await fetch(`/api/todos/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();
        if (data.success) {
            todos = todos.filter(t => t.id !== id);
            renderTodos();
        }
    } catch (error) {
        console.error('Error deleting todo:', error);
    }
}

// Filter todos based on current filter
function getFilteredTodos() {
    switch (currentFilter) {
        case 'completed':
            return todos.filter(t => t.completed);
        case 'pending':
            return todos.filter(t => !t.completed);
        default:
            return todos;
    }
}

// Update stats
function updateStats() {
    totalCount.textContent = todos.length;
    const completed = todos.filter(t => t.completed).length;
    completedCount.textContent = completed;
    pendingCount.textContent = todos.length - completed;
}

// Render todos
function renderTodos() {
    const filteredTodos = getFilteredTodos();
    
    // Clear list
    todoList.innerHTML = '';

    // Show/hide empty state
    if (filteredTodos.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }

    // Render todos
    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        const createdDate = new Date(todo.createdAt).toLocaleDateString();
        
        li.innerHTML = `
            <input
                type="checkbox"
                class="checkbox"
                ${todo.completed ? 'checked' : ''}
                onchange="toggleTodo('${todo.id}')"
            />
            <div class="todo-content">
                <div class="todo-title">${escapeHtml(todo.title)}</div>
                ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
                <small style="color: #bbb;">${createdDate}</small>
            </div>
            <div class="todo-actions">
                <button class="delete-btn" onclick="deleteTodo('${todo.id}')">Delete</button>
            </div>
        `;
        
        todoList.appendChild(li);
    });

    updateStats();
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Load todos when page loads
loadTodos();
