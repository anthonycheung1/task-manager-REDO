"use strict";

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getNextTaskId() {
  let highestTaskId = 0;
  for (const task of tasks) {
    highestTaskId = Math.max(highestTaskId, task.id);
  }
  return highestTaskId + 1;
}

const defaultTasks = [
  {
    id: 1,
    title: "Finish JavaScript/React project",
    description: "Complete the current frontend development project.",
    dueDate: "2026-09-05",
    priority: "high",
    completed: false
  },
  {
    id: 2,
    title: "Update CV",
    description: "Update the CV with recent frontend development projects.",
    dueDate: "2026-09-02",
    priority: "medium",
    completed: true
  },
  {
    id: 3,
    title: "Pay bills",
    description: "Pay outstanding bills.",
    dueDate: getToday(),
    priority: "high",
    completed: false
  }
];

let tasks = defaultTasks.map(task => ({ ...task }));

const taskForm = document.querySelector("#task-form");
const formHeading = document.querySelector("#form-heading");
const currentDateElement = document.querySelector("#current-date");
const taskTitleInput = document.querySelector("#task-title");
const taskDescriptionInput = document.querySelector("#task-description");
const taskDueDateInput = document.querySelector("#task-due-date");
const taskPriorityInput = document.querySelector("#task-priority");
const taskListContainer = document.querySelector("#task-list-container");
const submitTaskButton = taskForm.querySelector("button[type=submit]");
const cancelTaskButton = document.querySelector("#cancel-task-button");

function formatDate(dateString) {
  if (!dateString) return "No due date";
  const date = new Date(`${dateString}T00:00:00`);
  return date.toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
}

function displayCurrentDate() {
  if (!currentDateElement) return;
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  currentDateElement.textContent = `Today's date: ${formattedDate}`;
}

function formatPriorityLabel(priority) {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
}

function renderTasks(tasksToDisplay) {
  taskListContainer.replaceChildren();

  tasksToDisplay.forEach(task => {
    const taskCard = document.createElement("article");
    taskCard.className = "task-card";

    const taskHeader = document.createElement("div");
    taskHeader.className = "task-header";

    const taskTitle = document.createElement("h3");
    taskTitle.textContent = task.title;

    const priorityBadge = document.createElement("span");
    priorityBadge.className = `priority-badge priority-${task.priority}`;
    priorityBadge.textContent = formatPriorityLabel(task.priority);

    taskHeader.append(taskTitle, priorityBadge);

    const description = document.createElement("p");
    description.className = "task-description";
    description.textContent = task.description || "No description provided.";

    const dueDate = document.createElement("p");
    dueDate.className = "task-due-date";
    dueDate.textContent = `Due: ${formatDate(task.dueDate)}`;

    taskCard.append(taskHeader, description, dueDate);
    taskListContainer.appendChild(taskCard);
  });
}

function resetForm() {
  taskForm.reset();
  const today = getToday();
  taskDueDateInput.min = today;
  taskDueDateInput.value = today;
  taskPriorityInput.value = "medium";
  formHeading.textContent = "Add a Task";
  submitTaskButton.textContent = "Add Task";
}

cancelTaskButton.addEventListener("click", resetForm);

taskForm.addEventListener("submit", event => {
  event.preventDefault();

  const title = taskTitleInput.value.trim();
  const description = taskDescriptionInput.value.trim();
  const dueDate = taskDueDateInput.value;
  const priority = taskPriorityInput.value;

  if (!title || !dueDate) return;

  tasks.push({
    id: getNextTaskId(),
    title,
    description,
    dueDate,
    priority,
    completed: false
  });

  resetForm();
  renderTasks(tasks);
});

displayCurrentDate();
const initialToday = getToday();
taskDueDateInput.min = initialToday;
taskDueDateInput.value = initialToday;
renderTasks(tasks);