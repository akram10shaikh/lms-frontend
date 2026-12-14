import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { SIDEBAR_ITEMS } from './settingsData';

const SettingsSidebar = ({
  isMobile,
  sidebarOpen,
  onToggleSidebar,
  activeItem,
  onSelectItem,
}) => (
  <>
    {isMobile && (
      <button
        type="button"
        className="settings-mobile-menu-btn"
        onClick={onToggleSidebar}
      >
        <FontAwesomeIcon icon={faBars} />
        {sidebarOpen ? 'Hide Menu' : 'Show Menu'}
      </button>
    )}

    <aside className={`settings-sidebar${sidebarOpen ? ' settings-sidebar--open' : ''}`}>
      <h2 className="settings-sidebar-title">Settings</h2>

      <nav className="settings-sidebar-nav">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`settings-sidebar-item${isActive ? ' settings-sidebar-item--active' : ''}`}
              onClick={() => onSelectItem(item.id)}
            >
              <FontAwesomeIcon icon={item.icon} className="settings-sidebar-icon" />
              <span className="settings-sidebar-label">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  </>
);

export default SettingsSidebar;
