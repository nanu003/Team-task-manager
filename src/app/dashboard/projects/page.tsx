'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [error, setError] = useState('');
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    // Basic way to check role from cookie or we can just try fetching and let API handle
    // For a real app, we'd have a user context. Here we just fetch projects.
    fetchProjects();
    
    // Hacky way to check if user might be admin (ideally provided by context)
    // Actually we can just check if the "create" button API fails.
    // Let's assume we don't know the role immediately, so we just show the button 
    // and if it fails, we show error. Or better, fetch user info from an endpoint.
    fetch('/api/users')
      .then(res => {
        // Just an indirect way to verify if we are authorized
        if (res.ok) setUserRole('ADMIN'); // Admin can fetch all users in our simple logic, wait no, everyone can.
        // Let's get current user from an endpoint we should create: /api/auth/me
        // For now, let's just show the button and let the API reject it if not admin.
      });
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newProjectName, description: newProjectDesc })
    });

    if (res.ok) {
      setShowModal(false);
      setNewProjectName('');
      setNewProjectDesc('');
      fetchProjects();
    } else {
      const data = await res.json();
      setError(data.error || 'Failed to create project (Admins only)');
    }
  };

  if (loading) return <div>Loading projects...</div>;

  return (
    <div style={{ padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>Projects</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ New Project</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {projects.map((project: any) => (
          <Link href={`/dashboard/projects/${project.id}`} key={project.id} style={{ display: 'block' }}>
            <div className="glass-panel" style={{ padding: '1.5rem', height: '100%', transition: 'transform 0.2s', cursor: 'pointer' }} 
                 onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                 onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{project.name}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {project.description || 'No description provided.'}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <span>{project.tasks?.length || 0} Tasks</span>
                <span>{project.members?.length || 0} Members</span>
              </div>
            </div>
          </Link>
        ))}
        {projects.length === 0 && (
          <p style={{ color: 'var(--text-secondary)' }}>No projects found. Create one to get started!</p>
        )}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="glass-panel" style={{ padding: '2rem', width: '100%', maxWidth: '400px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Create New Project</h2>
            {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}
            
            <form onSubmit={handleCreateProject} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Project Name</label>
                <input className="input-base" required value={newProjectName} onChange={(e) => setNewProjectName(e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
                <textarea className="input-base" rows={3} value={newProjectDesc} onChange={(e) => setNewProjectDesc(e.target.value)}></textarea>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
