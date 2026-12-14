import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

const ChatCourseSidebar = ({ courseExpanded, onToggleCourse, onNavigateNotifications }) => (
  <aside className="chatwindow-left-sidebar">
    <h2 className="chatwindow-course-title">
      Web Development
      <br />
      Bootcamp
    </h2>

    <button type="button" className="chatwindow-menu-item" onClick={onToggleCourse}>
      <span>Course Material</span>
      <FontAwesomeIcon
        icon={courseExpanded ? faChevronUp : faChevronDown}
        className="chatwindow-chevron"
      />
    </button>

    <button type="button" className="chatwindow-menu-item">
      <span>Grades</span>
    </button>

    <button type="button" className="chatwindow-menu-item" onClick={onNavigateNotifications}>
      <span>Notifications</span>
    </button>

    <button type="button" className="chatwindow-menu-item chatwindow-menu-item--active">
      <span>Chat with Trainer</span>
    </button>
  </aside>
);

export default ChatCourseSidebar;
