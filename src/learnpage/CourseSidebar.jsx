import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './CourseSidebar.css';

const MODULE_NUMBERS = [1, 2, 3, 4, 5];

export default function CourseSidebar({
  courseTitle = 'Web Development Bootcamp',
  overviewPath = '/course-overview/web',
}) {
  const navigate = useNavigate();

  return (
    <div className="course-sidebar">
      <div className="course-header">
        <h2>{courseTitle}</h2>
        <Link to={overviewPath} className="overview-link">
          Overview
        </Link>
      </div>

      <div className="sidebar-section">
        <h4>Course Material</h4>
        <div className="module-list">
          {MODULE_NUMBERS.map((n) => (
            <Link key={n} to="/module1" className="module-item-link">
              <div className="module-item">
                <span className="module-number">{n}</span>
                <span>Module {n}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h4>Grades</h4>
      </div>

      <div
        className="sidebar-section"
        onClick={() => navigate('/notifications')}
        style={{ cursor: 'pointer' }}
      >
        <h4>Notifications</h4>
      </div>

      <div
        className="sidebar-section"
        onClick={() => navigate('/chatwindow')}
        style={{ cursor: 'pointer' }}
      >
        <h4>Chat with Trainer</h4>
      </div>
    </div>
  );
}
