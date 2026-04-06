let projects = [];
let selectedProjectId = null;

export function getProjects() {
    return projects;
}

export function setProjects(newProjects) {
    projects = newProjects;
}

export function getSelectedProjectId() {
    return selectedProjectId;
}

export function setSelectedProjectId(id) {
    selectedProjectId = id;
}