import React from 'react';

const navItems = [
  { icon: '⌂', label: 'Dashboard', badge: null, active: true },
  { icon: '✉', label: 'Inbox',     badge: '14',  active: false },
  { icon: '◷', label: 'Calendar',  badge: null,  active: false },
  { icon: '✓', label: 'Tasks',     badge: '3',   active: false },
  { icon: '♪', label: 'Notes',     badge: null,  active: false },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-dot" />
        <span className="logo-name">alfred<span>_</span></span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Workspace</div>
        {navItems.map(item => (
          <button
            key={item.label}
            className={`nav-item${item.active ? ' active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-user">
        <div className="user-avatar">CB</div>
        <div className="user-info">
          <div className="user-name">Clara B.</div>
          <div className="user-plan">Pro plan</div>
        </div>
      </div>
    </aside>
  );
}
