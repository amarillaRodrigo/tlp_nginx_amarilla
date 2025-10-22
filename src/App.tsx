import React, { useEffect, useState } from 'react'
import { createTask, deleteTask, listTasks, Task, updateTask } from './api'

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({ titulo: '', descripcion: '' })

  async function refresh() {
    try {
      setLoading(true)
      const data = await listTasks()
      setTasks(data)
      setError(null)
    } catch (e: any) {
      setError(e.message || 'Error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { refresh() }, [])

  async function onCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!form.titulo.trim()) return
    try {
      await createTask({ titulo: form.titulo.trim(), descripcion: form.descripcion.trim() || null })
      setForm({ titulo: '', descripcion: '' })
      refresh()
    } catch (e: any) {
      setError(e.message || 'Error al crear')
    }
  }

  async function toggle(id: number, estado: Task['estado']) {
    try {
      await updateTask(id, { estado: estado === 'pendiente' ? 'completada' : 'pendiente' })
      refresh()
    } catch (e: any) { setError(e.message || 'Error al cambiar estado') }
  }

  async function onEdit(id: number) {
    const titulo = prompt('Nuevo título:')
    if (titulo === null) return
    try {
      await updateTask(id, { titulo })
      refresh()
    } catch (e: any) { setError(e.message || 'Error al editar') }
  }

  async function onDelete(id: number) {
    if (!confirm('¿Eliminar tarea?')) return
    try {
      await deleteTask(id)
      refresh()
    } catch (e: any) { setError(e.message || 'Error al eliminar') }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand-bubble" aria-hidden>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 12c0-4.97 4.03-9 9-9s9 4.03 9 9-4.03 9-9 9-9-4.03-9-9z" fill="white" opacity="0.08"/>
            <path d="M7.5 12.5l2.5 2.5L16.5 9" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <h1 className="title">Gestor de Tareas</h1>
          <p className="subtitle">Relájate, apunta y olvida. Nosotros recordamos.</p>
        </div>
      </header>

      <main className="main">
        <form onSubmit={onCreate} className="task-form">
          <input
            className="input"
            placeholder="Título de la tarea"
            value={form.titulo}
            onChange={e => setForm(f => ({ ...f, titulo: e.target.value }))}
            required
          />
          <textarea
            className="textarea"
            placeholder="Descripción (opcional)"
            value={form.descripcion}
            onChange={e => setForm(f => ({ ...f, descripcion: e.target.value }))}
          />
          <div className="form-row">
            <button className="btn primary" type="submit">Crear</button>
            <button
              className="btn ghost"
              type="button"
              onClick={() => setForm({ titulo: '', descripcion: '' })}
            >Limpiar</button>
          </div>
        </form>

        {loading && <p className="muted">Cargando...</p>}
        {error && <p className="error">{error}</p>}

        <ul className="task-list">
          {tasks.map(t => (
            <li key={t.id} className="task-card">
              <div className="task-head">
                <div>
                  <strong className="task-title">{t.titulo}</strong>
                  <div className="task-meta">#{t.id} · <span className="tag">{t.estado}</span></div>
                </div>
                <div className="task-actions">
                  <button className="btn" onClick={() => toggle(t.id, t.estado)}>
                    {t.estado === 'pendiente' ? 'Completar' : 'Pendiente'}
                  </button>
                  <button className="btn" onClick={() => onEdit(t.id)}>Editar</button>
                  <button className="btn danger" onClick={() => onDelete(t.id)}>Eliminar</button>
                </div>
              </div>
              {t.descripcion && <p className="task-desc">{t.descripcion}</p>}
            </li>
          ))}
        </ul>
      </main>

      <footer className="footer">Hecho con calma · 2025</footer>
    </div>
  )
}