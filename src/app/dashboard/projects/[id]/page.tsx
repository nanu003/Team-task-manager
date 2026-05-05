'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const [project, setProject] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [error, setError] = useState('');

  // Task form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [assignedToId, setAssignedToId] = useState('');

  useEffect(() => {
    fetchProjectData();
    fetchUsers();
  }, [id]);

  const fetchProjectData = async () => {
    try {
      const res = await fetch(`/api/projects/${id}`);
      if (res.ok) {
        const data = await res.json();
        setProject(data);
        setTasks(data.tasks || []);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    const res = await fetch('/api/users');
    if (res.ok) {
      const data = await res.json();
      setUsers(data);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, dueDate, assignedToId, projectId: id })
    });

    if (res.ok) {
      setShowTaskModal(false);
      setTitle('');
      setDescription('');
      setDueDate('');
      setAssignedToId('');
      fetchProjectData(); // Refresh
    } else {
      const data = await res.json();
      setError(data.error || 'Failed to create task (Admins only)');
    }
  };

  const updateTaskStatus = async (taskId: string, newStatus: string) => {
    const res = await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });

    if (res.ok) {
      fetchProjectData();
    } else {
      alert('Failed to update task status');
    }
  };

  if (loading) return <div>Loading project details...</div>;
  if (!project) return <div>Project not found or access denied.</div>;

  const todoTasks = tasks.filter(t => t.status === 'TODO');
  const inProgressTasks = tasks.filter(t => t.status === 'IN_PROGRESS');
  const doneTasks = tasks.filter(t => t.status === 'DONE');

  const renderTaskCard = (task: any) => (
    <div key={task.id} className="glass-panel" style={{ padding: '1rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.05)' }}>
      <h4 style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>{task.title}</h4>
      {task.description && <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{task.description}</p>}
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>
        <span>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'None'}</span>
        <span>{task.assignedTo?.name || 'Unassigned'}</span>
      </div>
      
      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
        {task.status !== 'TODO' && (
          <button className="btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', flex: 1 }} onClick={() => updateTaskStatus(task.id, 'TODO')}>To Do</button>
        )}
        {task.status !== 'IN_PROGRESS' && (
          <button className="btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', flex: 1 }} onClick={() => updateTaskStatus(task.id, 'IN_PROGRESS')}>Start</button>
        )}
        {task.status !== 'DONE' && (
          <button className="btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', flex: 1 }} onClick={() => updateTaskStatus(task.id, 'DONE')}>Complete</button>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{project.name}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
        </div>
        <button className="btn-primary" onClick={() => setShowTaskModal(true)}>+ Add Task</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
        {/* TODO Column */}
        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', borderBottom: '2px solid var(--text-secondary)', paddingBottom: '0.5rem' }}>To Do ({todoTasks.length})</h3>
          {todoTasks.map(renderTaskCard)}
        </div>

        {/* IN PROGRESS Column */}
        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', borderBottom: '2px solid var(--accent-primary)', paddingBottom: '0.5rem' }}>In Progress ({inProgressTasks.length})</h3>
          {inProgressTasks.map(renderTaskCard)}
        </div>

        {/* DONE Column */}
        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', borderBottom: '2px solid var(--success)', paddingBottom: '0.5rem' }}>Done ({doneTasks.length})</h3>
          {doneTasks.map(renderTaskCard)}
        </div>
      </div>

      {showTaskModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="glass-panel" style={{ padding: '2rem', width: '100%', maxWidth: '500px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Add New Task</h2>
            {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}
            
            <form onSubmit={handleCreateTask} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Task Title</label>
                <input className="input-base" required value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
                <textarea className="input-base" rows={3} value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Due Date</label>
                <input type="date" className="input-base" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Assign To</label>
                <select className="input-base" value={assignedToId} onChange={(e) => setAssignedToId(e.target.value)} style={{ appearance: 'none', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                  <option value="">Unassigned</option>
                  {users.map(user => (
                    <option key={user.id} value={user.id}>{user.name} ({user.email})</option>
                  ))}
                </select>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowTaskModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
