import React from 'react';

const ChatThread = ({ selectedUser, messages }) => (
  <>
    <div className="chatwindow-header">
      <img src={selectedUser.avatar} alt={selectedUser.name} className="chatwindow-header-avatar" />
      <div className="chatwindow-header-info">
        <div className="chatwindow-header-name">{selectedUser.name}</div>
        <div className="chatwindow-header-status">
          <span aria-hidden="true">●</span> Online
        </div>
      </div>
    </div>

    <div className="chatwindow-messages-area">
      <div className="chatwindow-date-divider">
        <span className="chatwindow-date-badge">Today</span>
      </div>

      {messages.map((msg, idx) => {
        const isMe = msg.sender === 'me';
        return (
          <div
            key={`${msg.time}-${idx}`}
            className={`chatwindow-message-row ${isMe ? 'chatwindow-message-row--me' : 'chatwindow-message-row--other'}`}
          >
            <div
              className={`chatwindow-message-bubble ${isMe ? 'chatwindow-message-bubble--me' : 'chatwindow-message-bubble--other'}`}
            >
              {msg.text}
            </div>
            <div className="chatwindow-message-time">{msg.time}</div>
          </div>
        );
      })}
    </div>
  </>
);

export default ChatThread;
