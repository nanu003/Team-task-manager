import { headers } from 'next/headers';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function DashboardPage() {
  const headersList = await headers();
  const userId = headersList.get('x-user-id');
  const role = headersList.get('x-user-role');

  if (!userId) return null;

  // Fetch metrics
  const userFilter = role === 'ADMIN' ? {} : { 
    OR: [
      { project: { members: { some: { userId } } } },
      { assignedToId: userId }
    ]
  };
  
  const tasks = await prisma.task.findMany({
    where: userFilter,
    include: { project: true }
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t: any) => t.status === 'DONE').length;
  const inProgressTasks = tasks.filter((t: any) => t.status === 'IN_PROGRESS').length;
  
  const now = new Date();
  const overdueTasks = tasks.filter((t: any) => t.status !== 'DONE' && t.dueDate && new Date(t.dueDate) < now);

  return (
    <div style={{ padding: '1rem' }}>
      <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>
        Dashboard Overview
      </h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Total Tasks</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{totalTasks}</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Completed</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--success)' }}>{completedTasks}</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>In Progress</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{inProgressTasks}</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem', border: overdueTasks.length > 0 ? '1px solid var(--danger)' : undefined }}>
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Overdue</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: overdueTasks.length > 0 ? 'var(--danger)' : 'var(--text-primary)' }}>{overdueTasks.length}</p>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Overdue Tasks</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {overdueTasks.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No overdue tasks. Great job!</p>
        ) : (
          overdueTasks.map((task: any) => (
            <div key={task.id} className="glass-panel" style={{ padding: '1rem', borderLeft: '4px solid var(--danger)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontWeight: 'bold' }}>{task.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Project: {task.project.name}</p>
                </div>
                <Link href={`/dashboard/projects/${task.projectId}`} className="btn-secondary">
                  View Project
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
