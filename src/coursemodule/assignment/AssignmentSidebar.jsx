import React from 'react';

const MODULES = ['Module 1', 'Module 2', 'Module 3', 'Module 4', 'Module 5'];

const AssignmentSidebar = ({
  isMobile,
  sidebarOpen,
  onToggleSidebar,
  expandedModule,
  onSelectModule,
  onNavigateGuarded,
}) => (
  <>
    {isMobile && (
      <button
        type="button"
        className="assignment-mobile-menu-btn"
        onClick={onToggleSidebar}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12h18M3 6h18M3 18h18" />
        </svg>
        {sidebarOpen ? 'Hide Menu' : 'Show Menu'}
      </button>
    )}

    <aside className={`assignment-sidebar${sidebarOpen ? ' assignment-sidebar--open' : ''}`}>
      <div className="assignment-sidebar-header">
        <h2 className="assignment-sidebar-title">Web Development</h2>
        <p className="assignment-sidebar-subtitle">Bootcamp</p>
      </div>

      <div className="assignment-sidebar-section">
        <div className="assignment-sidebar-section-header">
          <span>Course Material</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>

        <ul className="assignment-module-list">
          {MODULES.map((module) => {
            const isActive = expandedModule === module;
            return (
              <li
                key={module}
                className={`assignment-module-item${isActive ? ' assignment-module-item--active' : ''}`}
                onClick={() => onSelectModule(module)}
              >
                {isActive && <div className="assignment-active-bar" />}
                <span
                  className={`assignment-module-indicator${isActive ? ' assignment-module-indicator--active' : ''}`}
                />
                {module}
              </li>
            );
          })}
        </ul>
      </div>

      <button type="button" className="assignment-sidebar-menu-item">
        <span>Grades</span>
      </button>

      <button
        type="button"
        className="assignment-sidebar-menu-item"
        onClick={() => onNavigateGuarded('/notifications')}
      >
        <span>Notifications</span>
      </button>

      <button
        type="button"
        className="assignment-sidebar-menu-item"
        onClick={() => onNavigateGuarded('/chatwindow')}
      >
        <span>Chat with Trainer</span>
      </button>
    </aside>
  </>
);

export default AssignmentSidebar;
