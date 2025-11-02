let currentDay = 'monday';

window.onload = function() {
  highlightDay(currentDay);
  loadLists();
};

function changeDay(day) {
  currentDay = day;
  document.getElementById('dayTitle').textContent = capitalize(day) + "’s Goals";
  highlightDay(day);
  loadLists();
}

// Highlight active day
function highlightDay(day) {
  document.querySelectorAll('.days button').forEach(btn => btn.classList.remove('active'));
  const activeButton = Array.from(document.querySelectorAll('.days button'))
    .find(b => b.textContent.toLowerCase().includes(day));
  if (activeButton) activeButton.classList.add('active');
}

// Add new goal
function addGoal() {
  const input = document.getElementById('newGoal');
  const text = input.value.trim();
  if (text === '') return alert('Please enter a goal.');
  addItem(currentDay + '_goals', 'goalList', text);
  input.value = '';
}

// Add new Do
function addDo() {
  const input = document.getElementById('newDo');
  const text = input.value.trim();
  if (text === '') return alert('Please enter a Do.');
  addItem(currentDay + '_dos', 'doList', text);
  input.value = '';
}

// Add item to list with checkbox
function addItem(storageKey, listId, text, completed = false) {
  const list = document.getElementById(listId);
  const li = document.createElement('li');
  li.innerHTML = `
    <input type="checkbox" ${completed ? 'checked' : ''} onchange="toggleComplete(this, '${storageKey}')">
    <span>${text}</span>
    <button onclick="removeItem(this, '${storageKey}')">Delete</button>
  `;
  if (completed) li.classList.add('completed');
  list.appendChild(li);
  saveList(storageKey, list);
}

// Toggle completion
function toggleComplete(checkbox, storageKey) {
  const li = checkbox.parentElement;
  li.classList.toggle('completed', checkbox.checked);
  const list = li.parentElement;
  saveList(storageKey, list);
}

// Remove item
function removeItem(button, storageKey) {
  const li = button.parentElement;
  li.remove();
  const list = li.parentElement;
  saveList(storageKey, list);
}

// Save list to localStorage
function saveList(storageKey, list) {
  const items = [];
  list.querySelectorAll('li').forEach(li => {
    items.push({
      text: li.querySelector('span').textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem(storageKey, JSON.stringify(items));
}

// Load all lists for the current day
function loadLists() {
  loadList(currentDay + '_goals', 'goalList');
  loadList(currentDay + '_dos', 'doList');
}

// Load specific list
function loadList(storageKey, listId) {
  const list = document.getElementById(listId);
  list.innerHTML = '';
  const items = JSON.parse(localStorage.getItem(storageKey)) || [];
  items.forEach(item => addItem(storageKey, listId, item.text, item.completed));
}

// Helper: capitalize first letter
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
