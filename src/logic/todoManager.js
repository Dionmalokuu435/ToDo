import { createTodo } from "../models/todo";
import { getProjectById, getSelectedProject } from "./projectManager";

export function addTodoToProject(projectId, title, description, dueDate, priority) {
  const project = getProjectById(projectId);
  if (!project) return null;

  const newTodo = createTodo(title, description, dueDate, priority);
  project.todos.push(newTodo);

  return newTodo;
}

export function addTodoToSelectedProject(title, description, dueDate, priority) {
  const selectedProject = getSelectedProject();
  if (!selectedProject) return null;

  const newTodo = createTodo(title, description, dueDate, priority);
  selectedProject.todos.push(newTodo);

  return newTodo;
}

export function deleteTodo(projectId, todoId) {
  const project = getProjectById(projectId);
  if (!project) return;

  project.todos = project.todos.filter((todo) => todo.id !== todoId);
}

export function toggleTodoComplete(projectId, todoId) {
  const project = getProjectById(projectId);
  if (!project) return;

  const todo = project.todos.find((item) => item.id === todoId);
  if (!todo) return;

  todo.completed = !todo.completed;
}

export function editTodo(projectId, todoId, updatedValues) {
  const project = getProjectById(projectId);
  if (!project) return;

  const todo = project.todos.find((item) => item.id === todoId);
  if (!todo) return;

  todo.title = updatedValues.title ?? todo.title;
  todo.description = updatedValues.description ?? todo.description;
  todo.dueDate = updatedValues.dueDate ?? todo.dueDate;
  todo.priority = updatedValues.priority ?? todo.priority;
}