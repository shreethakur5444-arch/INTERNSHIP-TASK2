/* ===========================
   script.js — Task 2
   Form Validation + To-Do List
   =========================== */


// ─────────────────────────────
// HAMBURGER MENU (Mobile)
// ─────────────────────────────

function toggleMenu() {
  const menu = document.getElementById("mobile-menu");
  menu.classList.toggle("open");
}


// ─────────────────────────────
// STEP 2: FORM VALIDATION
// ─────────────────────────────

function validateForm(event) {
  event.preventDefault(); // stop default submission

  let isValid = true;

  // Helper: show error
  function showError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    field.classList.add("invalid");
    error.textContent = message;
    isValid = false;
  }

  // Helper: clear error
  function clearError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    field.classList.remove("invalid");
    error.textContent = "";
  }

  // --- Validate Name ---
  const name = document.getElementById("name").value.trim();
  if (name === "") {
    showError("name", "name-error", "Full name is required.");
  } else if (name.length < 2) {
    showError("name", "name-error", "Name must be at least 2 characters.");
  } else {
    clearError("name", "name-error");
  }

  // --- Validate Email ---
  const email = document.getElementById("email").value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    showError("email", "email-error", "Email address is required.");
  } else if (!emailRegex.test(email)) {
    showError("email", "email-error", "Please enter a valid email address (e.g. user@example.com).");
  } else {
    clearError("email", "email-error");
  }

  // --- Validate Subject ---
  const subject = document.getElementById("subject").value;
  if (subject === "") {
    showError("subject", "subject-error", "Please select a subject.");
  } else {
    clearError("subject", "subject-error");
  }

  // --- Validate Message ---
  const message = document.getElementById("message").value.trim();
  if (message === "") {
    showError("message", "message-error", "Message is required.");
  } else if (message.length < 10) {
    showError("message", "message-error", "Message must be at least 10 characters.");
  } else {
    clearError("message", "message-error");
  }

  // --- Validate Checkbox ---
  const agree = document.getElementById("agree").checked;
  const agreeError = document.getElementById("agree-error");
  if (!agree) {
    agreeError.textContent = "You must agree to the terms and conditions.";
    isValid = false;
  } else {
    agreeError.textContent = "";
  }

  // --- If all valid, show success ---
  if (isValid) {
    document.getElementById("contact-form").reset();
    const successMsg = document.getElementById("success-msg");
    successMsg.style.display = "block";
    // Hide after 4 seconds
    setTimeout(() => {
      successMsg.style.display = "none";
    }, 4000);
  }
}

// Clear error styling on input change
document.addEventListener("DOMContentLoaded", function () {
  const fields = ["name", "email", "subject", "message"];
  fields.forEach(function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", function () {
        el.classList.remove("invalid");
        const errEl = document.getElementById(id + "-error");
        if (errEl) errEl.textContent = "";
      });
    }
  });
});


// ─────────────────────────────
// STEP 3: TO-DO LIST
// ─────────────────────────────

// Store all tasks as objects: { id, text, done }
let tasks = [];
let currentFilter = "all";
let nextId = 1;

// Add a new task
function addTask() {
  const input = document.getElementById("todo-input");
  const errorEl = document.getElementById("todo-error");
  const text = input.value.trim();

  // Validation
  if (text === "") {
    errorEl.textContent = "Please enter a task before adding.";
    input.focus();
    return;
  }
  errorEl.textContent = "";

  // Create task object
  const task = {
    id: nextId++,
    text: text,
    done: false,
  };

  tasks.push(task);
  input.value = "";
  input.focus();
  renderTasks();
}

// Toggle task done/undone
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    renderTasks();
  }
}

// Delete a task
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

// Clear all done tasks
function clearDone() {
  tasks = tasks.filter(t => !t.done);
  renderTasks();
}

// Filter tasks
function filterTasks(filter, btn) {
  currentFilter = filter;

  // Update active button
  document.querySelectorAll(".filter-btn").forEach(function (b) {
    b.classList.remove("active");
  });
  btn.classList.add("active");

  renderTasks();
}

// Render the task list into the DOM
function renderTasks() {
  const list = document.getElementById("todo-list");
  const countEl = document.getElementById("task-count");
  list.innerHTML = "";

  // Filter
  let filtered = tasks;
  if (currentFilter === "active") {
    filtered = tasks.filter(t => !t.done);
  } else if (currentFilter === "done") {
    filtered = tasks.filter(t => t.done);
  }

  // Empty state
  if (filtered.length === 0) {
    list.innerHTML = '<li class="empty-msg">No tasks here.</li>';
  } else {
    filtered.forEach(function (task) {
      const li = document.createElement("li");
      li.className = "todo-item" + (task.done ? " done" : "");
      li.id = "task-" + task.id;

      // Checkbox
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", "Mark task as done");
      checkbox.addEventListener("change", function () {
        toggleTask(task.id);
      });

      // Task text
      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      // Delete button
      const delBtn = document.createElement("button");
      delBtn.className = "delete-btn";
      delBtn.textContent = "✕";
      delBtn.title = "Remove task";
      delBtn.addEventListener("click", function () {
        deleteTask(task.id);
      });

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(delBtn);
      list.appendChild(li);
    });
  }

  // Update count (only active tasks)
  const remaining = tasks.filter(t => !t.done).length;
  countEl.textContent = remaining + (remaining === 1 ? " task remaining" : " tasks remaining");
}

// Initialize with a couple of example tasks
document.addEventListener("DOMContentLoaded", function () {
  const examples = ["Learn HTML basics", "Style with CSS", "Add JavaScript interactivity"];
  examples.forEach(function (text) {
    tasks.push({ id: nextId++, text: text, done: false });
  });
  renderTasks();
});
