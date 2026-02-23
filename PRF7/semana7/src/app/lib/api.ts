const API_BASE = 'http://localhost:3001/api/tareas';

export interface Task {
  id: string;
  nombreResponsable: string;
  descripcionTarea: string;
  correoElectronico: string;
  ejecutada: boolean;
  fechaPlazo: string; // ISO format, e.g., "2026-02-18T09:00:00"
  fechaCreacion: string; // también presente, pero solo lectura
}

export type TaskFormData = Omit<Task, 'id' | 'fechaCreacion'>;

export async function getTasks(): Promise<Task[]> {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error('Error fetching tasks');
  return res.json();
}

export async function createTask(task: TaskFormData): Promise<Task> {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Error creating task');
  }
  return res.json();
}

export async function updateTask(id: string, task: Omit<TaskFormData, 'nombreResponsable'>): Promise<Task> {
  console.log("Request payload for updateTask:", task);
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Error updating task');
  }
  return res.json();
}

export async function deleteTask(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Error deleting task');
  }
}