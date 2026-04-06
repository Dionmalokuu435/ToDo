import { createProject } from "../models/project";
import {
  getProjects,
  setProjects,
  getSelectedProjectId,
  setSelectedProjectId,
} from "./appState";

export function addProject(name) {
  const projects = getProjects();
  const newProject = createProject(name);

  projects.push(newProject);

  if (!getSelectedProjectId()) {
    setSelectedProjectId(newProject.id);
  }

  return newProject;
}

export function getProjectById(projectId) {
  const projects = getProjects();
  return projects.find((project) => project.id === projectId);
}

export function getSelectedProject() {
  const selectedProjectId = getSelectedProjectId();
  if (!selectedProjectId) return null;

  return getProjectById(selectedProjectId);
}

export function selectProject(projectId) {
  setSelectedProjectId(projectId);
}

export function deleteProject(projectId) {
  const projects = getProjects();
  const filteredProjects = projects.filter((project) => project.id !== projectId);

  setProjects(filteredProjects);

  const currentSelectedId = getSelectedProjectId();
  if (currentSelectedId === projectId) {
    if (filteredProjects.length > 0) {
      setSelectedProjectId(filteredProjects[0].id);
    } else {
      setSelectedProjectId(null);
    }
  }
}