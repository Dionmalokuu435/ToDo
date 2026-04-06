const STORAGE_KEY = "todo-projects";

export function saveProjects(projects) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function loadProjects() {
    const storedProjects = localStorage.getItem(STORAGE_KEY);

     if (!storedProjects) return [];

     try {
    return JSON.parse(storedProjects);
  } catch (error) {
    console.error("Error loading projects from localStorage:", error);
    return [];
  }
}