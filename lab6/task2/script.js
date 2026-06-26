let tasks = [];
let currentSort = 'new';
let editingTaskId = null;

function addTask(oldTasks, text) {
    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };
    return oldTasks.concat(newTask);
}

function removeTask(oldTasks, id) {
    return oldTasks.filter(function(task) {
        return task.id !== id;
    });
}

function toggleTask(oldTasks, id) {
    return oldTasks.map(function(task) {
        if (task.id === id) {
            return { id: task.id, text: task.text, completed: !task.completed };
        }
        return task;
    });
}

function updateTaskText(oldTasks, id, newText) {
    return oldTasks.map(function(task) {
        if (task.id === id) {
            return { id: task.id, text: newText, completed: task.completed };
        }
        return task;
    });
}

function sortTasks(tasksToSort, sortType) {
    let copy = tasksToSort.slice();

    if (sortType === 'new') {
        copy.sort(function(a, b) { return b.id - a.id; });
    } else if (sortType === 'old') {
        copy.sort(function(a, b) { return a.id - b.id; });
    } else if (sortType === 'done') {
        copy.sort(function(a, b) {
            if (a.completed === b.completed) return 0;
            if (a.completed === true) return 1;
            return -1;
        });
    }
    return copy;
}

const taskListElement = document.getElementById('task-list');

function render() {
    taskListElement.innerHTML = '';

    let tasksToShow = sortTasks(tasks, currentSort);

    tasksToShow.forEach(function(task) {
        const li = document.createElement('li');
        
        if (task.completed) {
            li.classList.add('completed');
        }

        if (editingTaskId === task.id) {
            const input = document.createElement('input');
            input.type = 'text';
            input.value = task.text;

            const saveBtn = document.createElement('button');
            saveBtn.className = 'btn save-btn';
            saveBtn.textContent = 'Зберегти';
            saveBtn.onclick = function() {
                tasks = updateTaskText(tasks, task.id, input.value);
                editingTaskId = null;
                render();
            };

            li.appendChild(input);
            li.appendChild(saveBtn);
        }
        else {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = task.completed;
            checkbox.onclick = function() {
                tasks = toggleTask(tasks, task.id);
                render();
            };

            const span = document.createElement('span');
            span.className = 'task-text';
            span.textContent = task.text;
            span.onclick = function() {
                tasks = toggleTask(tasks, task.id);
                render();
            };

            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'actions';

            const editBtn = document.createElement('button');
            editBtn.className = 'btn edit-btn';
            editBtn.textContent = 'Редагувати';
            editBtn.onclick = function() {
                editingTaskId = task.id;
                render();
            };

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn delete-btn';
            deleteBtn.textContent = 'Видалити';
            deleteBtn.onclick = function() {
                li.classList.add('fade-out');
                setTimeout(function() {
                    tasks = removeTask(tasks, task.id);
                    render();
                }, 300);
            };

            actionsDiv.appendChild(editBtn);
            actionsDiv.appendChild(deleteBtn);

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(actionsDiv);
        }

        taskListElement.appendChild(li);
    });
}

document.getElementById('add-form').onsubmit = function(event) {
    event.preventDefault();
    const input = document.getElementById('task-input');
    
    if (input.value.trim() !== '') {
        tasks = addTask(tasks, input.value);
        input.value = '';
        render();
    }
};

document.getElementById('sort-select').onchange = function(event) {
    currentSort = event.target.value;
    render();
};
render();