import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faChevronDown,
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons';
import {
  faLinkedin,
  faFacebook,
  faXTwitter,
  faWhatsapp,
} from '@fortawesome/free-brands-svg-icons';
import logo from '../../assets/logo.png';
import avatar from '../../assets/avatar.png';
import './CourseShell.css';

const SHARE_URL = 'https://learnpro.com/courses/web-development';
const MODULES = ['Module 1', 'Module 2', 'Module 3', 'Module 4', 'Module 5'];

export default function CourseShell({
  activeHeader = 'my-learnings',
  onMyLearningsClick,
  onAnnouncementsClick,
  activeSidebarTab = 'course',
  onOverviewClick,
  onNotificationsClick,
  onChatClick,
  onModule1Click,
  notificationLabel = 'Notifications',
  children,
}) {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSharePopup, setShowSharePopup] = useState(false);

  const handleMyLearnings = onMyLearningsClick || (() => navigate('/learnpage'));
  const handleAnnouncements = onAnnouncementsClick || (() => navigate('/announcements'));
  const handleModule1 = onModule1Click || (() => navigate('/module1'));
  const handleNotifications = onNotificationsClick || (() => navigate('/notifications'));
  const handleChat = onChatClick || (() => navigate('/chatwindow'));

  return (
    <div className="dashboard-container">
      <header className="learning-header">
        <div className="logo-container">
          <span className="logo-icon">
            <img src={logo} alt="logo" />
          </span>
          <h1>LearnPro</h1>
        </div>
        <div className="search-container">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
          <input className="search-bar" placeholder="What do you like to learn ?" />
        </div>
        <div className="header-buttons">
          <button
            type="button"
            className={`header-btns ${activeHeader === 'my-learnings' ? 'active' : ''}`}
            onClick={handleMyLearnings}
          >
            My Learnings
          </button>
          <button
            type="button"
            className={`header-btn ${activeHeader === 'announcements' ? 'active' : ''}`}
            onClick={handleAnnouncements}
          >
            Announcements
          </button>
          <div className="profile-wrapper" onClick={() => setShowDropdown((prev) => !prev)}>
            <img src={avatar} alt="Profile" className="profile-image" />
            <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
            {showDropdown && (
              <div className="dropdown-menu">
                <p onClick={() => navigate('/myProfile')}>My Profile</p>
                <p onClick={() => navigate('/settings')}>Settings</p>
                <p onClick={() => navigate('/login')}>Logout</p>
                <p
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowSharePopup(true);
                    setShowDropdown(false);
                  }}
                >
                  Share
                </p>
              </div>
            )}
          </div>
        </div>
      </header>

      {showSharePopup && (
        <div className="share-overlay" onClick={() => setShowSharePopup(false)}>
          <div className="share-popup" onClick={(e) => e.stopPropagation()}>
            <h3>Share this page</h3>
            <p>Show your friends what they can learn on LearnPro</p>

            <div className="share-icons">
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${SHARE_URL}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faLinkedin} className="icon" />
                <span>LinkedIn</span>
              </a>
              <a href={`mailto:?subject=Check%20this%20course&body=${SHARE_URL}`}>
                <FontAwesomeIcon icon={faEnvelope} className="icon" />
                <span>Email</span>
              </a>
              <a
                href={`https://wa.me/?text=${SHARE_URL}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="icon" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${SHARE_URL}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faFacebook} className="icon" />
                <span>Facebook</span>
              </a>
              <a
                href={`https://twitter.com/share?url=${SHARE_URL}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faXTwitter} className="icon" />
                <span>X</span>
              </a>
            </div>

            <div className="copy-section">
              <input type="text" value={SHARE_URL} readOnly />
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(SHARE_URL);
                  setShowSharePopup(false);
                }}
              >
                COPY
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="dashboard-body">
        <div className="sidebar">
          <h3 className="sidebar-title">Web Development Bootcamp</h3>
          <ul className="sidebar-list">
            <li
              className={`sidebar-link ${activeSidebarTab === 'course' ? 'active' : ''}`}
              onClick={onOverviewClick}
            >
              Overview
            </li>

            <li className="sidebar-link dropdown" onClick={() => setIsExpanded((prev) => !prev)}>
              <span>Course Material</span>
              <span className="arrow">{isExpanded ? '▲' : '▼'}</span>
            </li>

            {isExpanded && (
              <ul className="module-list">
                {MODULES.map((label, idx) => (
                  <li
                    key={label}
                    onClick={idx === 0 ? handleModule1 : undefined}
                    style={idx === 0 ? { cursor: 'pointer' } : undefined}
                  >
                    <span className="dot" /> {label}
                  </li>
                ))}
              </ul>
            )}

            <li className="sidebar-link">Grades</li>
            <li
              className={`sidebar-link ${activeSidebarTab === 'notification' ? 'active' : ''}`}
              onClick={handleNotifications}
              style={{ cursor: 'pointer' }}
            >
              {notificationLabel}
            </li>
            <li
              className={`sidebar-link ${activeSidebarTab === 'chat' ? 'active' : ''}`}
              onClick={handleChat}
              style={{ cursor: 'pointer' }}
            >
              Chat with Trainer
            </li>
          </ul>
        </div>

        {children}
      </div>
    </div>
  );
}
