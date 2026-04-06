import "./style.css";

import { loadProjects, saveProjects } from "./logic/storage";
import { getProjects, setProjects } from "./logic/appState";
import { addProject, selectProject, getSelectedProject } from "./logic/projectManager";
import {
  addTodoToSelectedProject,
  deleteTodo,
  toggleTodoComplete,
} from "./logic/todoManager";

const storedProjects = loadProjects();

if (storedProjects.length > 0) {
  setProjects(storedProjects);
  selectProject(storedProjects[0].id);
} else {
  const defaultProject = addProject("Default");
  selectProject(defaultProject.id);

  addTodoToSelectedProject(
    "Finish Odin Todo List",
    "Build the basic structure of the app",
    "2026-04-10",
    "high"
  );

  saveProjects(getProjects());
}

const app = document.getElementById("app");
const todosDiv = document.getElementById("todos");
const todoForm = document.getElementById("todo-form");

function renderProjectsUI() {
  app.innerHTML = `
    <h2>Projects</h2>
    <ul>
      ${getProjects()
        .map(
          (project) => `
            <li data-id="${project.id}" class="project-item">
              ${project.name}
            </li>
          `
        )
        .join("")}
    </ul>
  `;

  document.querySelectorAll(".project-item").forEach((item) => {
    item.addEventListener("click", () => {
      const projectId = item.dataset.id;
      selectProject(projectId);
      renderTodosUI();
    });
  });
}

function renderTodosUI() {
  const project = getSelectedProject();

  if (!project) {
    todosDiv.innerHTML = "<p>No project selected</p>";
    return;
  }

  todosDiv.innerHTML = `
    <h2>${project.name} Todos</h2>
    <ul>
      ${project.todos
        .map(
          (todo) => `
            <li>
              <span 
                class="todo-text" 
                data-id="${todo.id}" 
                style="${todo.completed ? "text-decoration: line-through;" : ""}"
              >
                ${todo.title} - ${todo.dueDate} (${todo.priority})
              </span>
              <button data-id="${todo.id}" class="delete-btn">❌</button>
            </li>
          `
        )
        .join("")}
    </ul>
  `;

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const todoId = btn.dataset.id;
      const currentProject = getSelectedProject();

      deleteTodo(currentProject.id, todoId);
      saveProjects(getProjects());
      renderTodosUI();
    });
  });

  document.querySelectorAll(".todo-text").forEach((item) => {
    item.addEventListener("click", () => {
      const todoId = item.dataset.id;
      const currentProject = getSelectedProject();

      toggleTodoComplete(currentProject.id, todoId);
      saveProjects(getProjects());
      renderTodosUI();
    });
  });
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;

  addTodoToSelectedProject(title, description, dueDate, priority);
  saveProjects(getProjects());
  renderTodosUI();

  todoForm.reset();
});

renderProjectsUI();
renderTodosUI();