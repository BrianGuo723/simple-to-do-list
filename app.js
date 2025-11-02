// Task Manager Application
// Uses localStorage to persist tasks

class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentView = 'active';
        this.initializeApp();
    }

    // Load tasks from localStorage
    loadTasks() {
        const stored = localStorage.getItem('tasks');
        return stored ? JSON.parse(stored) : [];
    }

    // Save tasks to localStorage
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    // Generate unique ID for tasks
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Add a new task
    addTask(name, description) {
        const task = {
            id: this.generateId(),
            name: name.trim(),
            description: description.trim(),
            completed: false,
            archived: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };

        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
        return task;
    }

    // Mark task as completed
    completeTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = true;
            task.completedAt = new Date().toISOString();
            this.saveTasks();
            this.renderTasks();
        }
    }

    // Mark task as incomplete (uncomplete)
    uncompleteTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = false;
            task.completedAt = null;
            this.saveTasks();
            this.renderTasks();
        }
    }

    // Archive a task
    archiveTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.archived = true;
            if (!task.completed) {
                task.completed = true;
                task.completedAt = new Date().toISOString();
            }
            this.saveTasks();
            this.renderTasks();
        }
    }

    // Delete a task
    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(t => t.id !== id);
            this.saveTasks();
            this.renderTasks();
        }
    }

    // Get active tasks (not archived)
    getActiveTasks() {
        return this.tasks.filter(t => !t.archived);
    }

    // Get archived tasks
    getArchivedTasks() {
        return this.tasks.filter(t => t.archived);
    }

    // Format date for display
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Create task card HTML
    createTaskCard(task) {
        const card = document.createElement('div');
        card.className = `task-card ${task.completed ? 'completed' : ''}`;
        card.dataset.id = task.id;

        const completedInfo = task.completedAt
            ? `<div class="task-meta">✅ Completed: ${this.formatDate(task.completedAt)}</div>`
            : '';

        const actions = task.archived
            ? `
                <button class="btn btn-danger" onclick="taskManager.deleteTask('${task.id}')">
                    🗑️ Delete
                </button>
              `
            : task.completed
            ? `
                <button class="btn btn-secondary" onclick="taskManager.uncompleteTask('${task.id}')">
                    ↩️ Uncomplete
                </button>
                <button class="btn btn-secondary" onclick="taskManager.archiveTask('${task.id}')">
                    📦 Archive
                </button>
                <button class="btn btn-danger" onclick="taskManager.deleteTask('${task.id}')">
                    🗑️ Delete
                </button>
              `
            : `
                <button class="btn btn-secondary" onclick="taskManager.completeTask('${task.id}')">
                    ✓ Complete
                </button>
                <button class="btn btn-danger" onclick="taskManager.deleteTask('${task.id}')">
                    🗑️ Delete
                </button>
              `;

        card.innerHTML = `
            <div class="task-header">
                <div class="task-title">${this.escapeHtml(task.name)}</div>
            </div>
            ${task.description ? `<div class="task-description">${this.escapeHtml(task.description)}</div>` : ''}
            <div class="task-meta">📅 Created: ${this.formatDate(task.createdAt)}</div>
            ${completedInfo}
            <div class="task-actions">
                ${actions}
            </div>
        `;

        return card;
    }

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Render tasks based on current view
    renderTasks() {
        const activeTasksContainer = document.getElementById('activeTasks');
        const archivedTasksContainer = document.getElementById('archivedTasks');
        const emptyActiveState = document.getElementById('emptyActiveState');
        const emptyArchivedState = document.getElementById('emptyArchivedState');

        // Clear containers
        activeTasksContainer.innerHTML = '';
        archivedTasksContainer.innerHTML = '';

        // Render active tasks
        const activeTasks = this.getActiveTasks();
        if (activeTasks.length === 0) {
            emptyActiveState.style.display = 'block';
        } else {
            emptyActiveState.style.display = 'none';
            activeTasks.forEach(task => {
                activeTasksContainer.appendChild(this.createTaskCard(task));
            });
        }

        // Render archived tasks
        const archivedTasks = this.getArchivedTasks();
        if (archivedTasks.length === 0) {
            emptyArchivedState.style.display = 'block';
        } else {
            emptyArchivedState.style.display = 'none';
            archivedTasks.forEach(task => {
                archivedTasksContainer.appendChild(this.createTaskCard(task));
            });
        }
    }

    // Switch between active and archived views
    switchView(view) {
        this.currentView = view;
        const activeView = document.getElementById('activeTasksView');
        const archivedView = document.getElementById('archivedTasksView');
        const activeBtn = document.getElementById('activeViewBtn');
        const archivedBtn = document.getElementById('archivedViewBtn');
        const addTaskSection = document.getElementById('addTaskSection');

        if (view === 'active') {
            activeView.classList.remove('hidden');
            archivedView.classList.add('hidden');
            activeBtn.classList.add('active');
            archivedBtn.classList.remove('active');
            addTaskSection.style.display = 'block';
        } else {
            activeView.classList.add('hidden');
            archivedView.classList.remove('hidden');
            activeBtn.classList.remove('active');
            archivedBtn.classList.add('active');
            addTaskSection.style.display = 'none';
        }
    }

    // Initialize the application
    initializeApp() {
        // Render initial tasks
        this.renderTasks();

        // Set up form submission
        const form = document.getElementById('taskForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('taskName');
            const descriptionInput = document.getElementById('taskDescription');

            if (nameInput.value.trim()) {
                this.addTask(nameInput.value, descriptionInput.value);
                nameInput.value = '';
                descriptionInput.value = '';
                nameInput.focus();
            }
        });

        // Set up view toggle buttons
        document.getElementById('activeViewBtn').addEventListener('click', () => {
            this.switchView('active');
        });

        document.getElementById('archivedViewBtn').addEventListener('click', () => {
            this.switchView('archived');
        });

        // Start with active view
        this.switchView('active');
    }
}

// Initialize the app when DOM is ready
let taskManager;
document.addEventListener('DOMContentLoaded', () => {
    taskManager = new TaskManager();
});
