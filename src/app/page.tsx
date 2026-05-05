'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      
      {/* Animated Background Elements */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%', zIndex: 0, filter: 'blur(40px)' }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%', zIndex: 0, filter: 'blur(40px)' }}></div>

      <div style={{ zIndex: 1, textAlign: 'center', maxWidth: '800px', padding: '2rem' }}>
        <h1 style={{ fontSize: '4rem', fontWeight: '800', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          Manage your team's work with <span className="gradient-text">TaskFlow Pro</span>
        </h1>
        
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto', lineHeight: 1.6 }}>
          The premium, intuitive, and lightning-fast project management tool designed for modern teams. Organize tasks, track progress, and hit deadlines flawlessly.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <Link href="/register" className="btn-primary" style={{ fontSize: '1.125rem', padding: '0.75rem 2rem', borderRadius: '9999px' }}>
            Get Started Free
          </Link>
          <Link href="/login" className="btn-secondary" style={{ fontSize: '1.125rem', padding: '0.75rem 2rem', borderRadius: '9999px', background: 'rgba(255,255,255,0.05)' }}>
            Login
          </Link>
        </div>
      </div>

      {/* Feature highlight mockup */}
      <div className="glass-panel" style={{ zIndex: 1, marginTop: '4rem', width: '90%', maxWidth: '1000px', height: '400px', background: 'linear-gradient(180deg, rgba(26,29,36,0.8) 0%, rgba(15,17,21,1) 100%)', borderTop: '1px solid rgba(255,255,255,0.1)', borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)', borderBottom: 'none', borderTopLeftRadius: '1rem', borderTopRightRadius: '1rem', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ height: '3rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', padding: '0 1rem', gap: '0.5rem' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }}></div>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }}></div>
        </div>
        <div style={{ flex: 1, padding: '2rem', display: 'flex', gap: '2rem' }}>
           <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.05)' }}></div>
           <div style={{ flex: 2, background: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.05)' }}></div>
        </div>
      </div>
    </div>
  );
}
