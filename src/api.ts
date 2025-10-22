export type Task = {
  id: number;
  titulo: string;
  descripcion: string | null;
  estado: 'pendiente' | 'completada';
  created_at: string;
  updated_at: string;
};

const base = '' // Nginx proxies same-origin: '' resolves to current host

export async function listTasks(): Promise<Task[]> {
  const res = await fetch(`${base}/api/tasks`);
  if (!res.ok) throw new Error('Error al listar');
  return res.json();
}

export async function createTask(data: { titulo: string; descripcion?: string | null; estado?: 'pendiente'|'completada' }) {
  const res = await fetch(`${base}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Error al crear');
  return res.json();
}

export async function updateTask(id: number, data: Partial<Omit<Task, 'id'|'created_at'|'updated_at'>>) {
  const res = await fetch(`${base}/api/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Error al editar');
  return res.json();
}

export async function deleteTask(id: number) {
  const res = await fetch(`${base}/api/tasks/${id}`, { method: 'DELETE' });
  if (!res.ok && res.status !== 204) throw new Error('Error al eliminar');
}