import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';

const ConversationList = ({ conversations, selectedUserId, onSelectUser }) => (
  <div className="chatwindow-conversations-sidebar">
    <div className="chatwindow-search-box">
      <div className="chatwindow-search-wrapper">
        <span className="chatwindow-search-label">Search</span>
        <span className="chatwindow-search-filter">Name</span>
        <FontAwesomeIcon icon={faSearch} className="chatwindow-search-icon" />
      </div>
    </div>

    <div className="chatwindow-recent-title">Recent conversations</div>

    <div className="chatwindow-conversation-list">
      {conversations.map((conv) => {
        const isActive = selectedUserId === conv.id;
        return (
          <div
            key={conv.id}
            className={`chatwindow-conversation-item${isActive ? ' chatwindow-conversation-item--active' : ''}`}
            onClick={() => onSelectUser(conv)}
          >
            <img
              src={conv.avatar}
              alt={conv.name}
              className={`chatwindow-avatar${isActive ? ' chatwindow-avatar--active' : ''}`}
            />
            <div className="chatwindow-conversation-info">
              <div className="chatwindow-conversation-name">{conv.name}</div>
              <div className="chatwindow-conversation-message">{conv.message}</div>
            </div>
            <div className="chatwindow-conversation-time">{conv.time}</div>
          </div>
        );
      })}
    </div>
  </div>
);

export default ConversationList;
