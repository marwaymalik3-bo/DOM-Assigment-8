// Elements
const input = document.getElementById('nameInput');
const saveBtn = document.getElementById('saveButton');
const removeBtn = document.getElementById('removeButton');
const display = document.getElementById('displayName');
const darkModeBtn = document.getElementById('darkModeButton');
const clearAllBtn = document.getElementById('clearAllButton');

// Task 2: Display saved name on page load
window.addEventListener('DOMContentLoaded', () => {
  const savedName = localStorage.getItem('userName');
  if (savedName) {
    display.textContent = `Saved Name: ${savedName}`;
  }

  const darkMode = localStorage.getItem('darkMode');
  if (darkMode === 'enabled') {
    document.body.classList.add('dark-mode');
  }
});

// Task 1 & 3: Save/Update name
saveBtn.addEventListener('click', () => {
  const name = input.value.trim();
  if (name === "") {
    alert("Name cannot be empty");
    return;
  }
  localStorage.setItem('userName', name);
  display.textContent = `Saved Name: ${name}`;
  input.value = "";
});

// Task 4: Remove name
removeBtn.addEventListener('click', () => {
  localStorage.removeItem('userName');
  display.textContent = "";
});

// Task 5: Toggle Dark Mode
darkModeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('darkMode', 'enabled');
  } else {
    localStorage.setItem('darkMode', 'disabled');
  }
});

// Task 6: Clear all storage
clearAllBtn.addEventListener('click', () => {
  localStorage.clear();
  display.textContent = "";
  document.body.classList.remove('dark-mode');
});