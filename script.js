const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const msg = document.getElementById('msg');

function createTaskElement(taskText) {
  const li = document.createElement('li');
  li.className = 'task-item';

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = taskText;

  const del = document.createElement('button');
  del.className = 'delete-btn';
  del.textContent = 'Eliminar';

  del.addEventListener('click', function () {
    li.remove();
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(del);
  taskList.appendChild(li);


  saveTasks();
}

function saveTasks() {
  const items = document.querySelectorAll('.task-item');
  const tasks = []; 

  items.forEach(function (li) {
    const textEl = li.querySelector('.task-text');
    tasks.push(textEl ? textEl.textContent : '');
  });

  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem('tasks')) || [];
  saved.forEach(function (t) {
    createTaskElement(t);
  });
}
loadTasks();

function addTaskFromInput() {
  const text = taskInput.value.trim();

  if (text === '') {
    msg.textContent = 'Escribe algo antes de agregar 🙂';
    setTimeout(() => (msg.textContent = ''), 1800);
    return;
  }

  createTaskElement(text);
  taskInput.value = '';
  taskInput.focus();
}

addBtn.addEventListener('click', addTaskFromInput);

taskInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    addTaskFromInput();
  }
});
