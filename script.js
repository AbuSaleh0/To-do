const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const taskStats = document.getElementById('taskStats');
const clearCompleted = document.getElementById('clearCompleted');

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

function loadTodos() {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    todoList.innerHTML = '';
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span class="task-text">${todo.text}</span>
            <div class="task-actions">
                <button class="complete-btn">✓</button>
                <button class="delete-btn">✗</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

function updateStats() {
    const total = todoList.children.length;
    const completed = todoList.querySelectorAll('.completed').length;
    taskStats.textContent = `Total: ${total} | Completed: ${completed}`;
}

function saveTodos() {
    const todos = Array.from(todoList.children).map(li => ({
        text: li.querySelector('.task-text').textContent,
        completed: li.classList.contains('completed')
    }));
    localStorage.setItem('todos', JSON.stringify(todos));
    updateStats();
}

function addTodo() {
    const text = todoInput.value.trim();
    if (!text) return;
    
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.innerHTML = `
        <span class="task-text">${text}</span>
        <div class="task-actions">
            <button class="complete-btn">✓</button>
            <button class="delete-btn">✗</button>
        </div>
    `;
    
    todoList.appendChild(li);
    todoInput.value = '';
    saveTodos();
}

todoList.addEventListener('click', (e) => {
    if (e.target.classList.contains('complete-btn')) {
        e.target.closest('.todo-item').classList.toggle('completed');
        saveTodos();
    }
    if (e.target.classList.contains('delete-btn')) {
        e.target.closest('.todo-item').remove();
        saveTodos();
    }
});

clearCompleted.addEventListener('click', () => {
    todoList.querySelectorAll('.completed').forEach(item => item.remove());
    saveTodos();
});

loadTodos();

// Mobile hamburger menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});