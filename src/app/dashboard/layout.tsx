'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* Sidebar */}
      <aside className="glass-panel" style={{ width: '250px', margin: '1rem', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem', border: '1px solid var(--border-glass)' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }} className="gradient-text">
          TaskFlow Pro
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <Link href="/dashboard" style={{
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            background: pathname === '/dashboard' ? 'var(--bg-secondary)' : 'transparent',
            color: pathname === '/dashboard' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontWeight: pathname === '/dashboard' ? 'bold' : 'normal',
            transition: 'all 0.2s ease'
          }}>
            Dashboard
          </Link>
          <Link href="/dashboard/projects" style={{
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            background: pathname.includes('/dashboard/projects') ? 'var(--bg-secondary)' : 'transparent',
            color: pathname.includes('/dashboard/projects') ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontWeight: pathname.includes('/dashboard/projects') ? 'bold' : 'normal',
            transition: 'all 0.2s ease'
          }}>
            Projects
          </Link>
        </nav>

        <button onClick={handleLogout} className="btn-secondary" style={{ marginTop: 'auto' }}>
          Log Out
        </button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {children}
        </div>
      </main>
    </div>
  );
}
