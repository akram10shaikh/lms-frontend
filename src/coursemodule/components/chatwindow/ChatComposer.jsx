import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { CURRENT_USER_AVATAR } from './chatData';

const ChatComposer = ({ messageText, onChangeMessage, onSendMessage }) => (
  <div className="chatwindow-input-area">
    <img src={CURRENT_USER_AVATAR} alt="You" className="chatwindow-input-avatar" />
    <input
      type="text"
      placeholder="Send your message.."
      value={messageText}
      onChange={(e) => onChangeMessage(e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && onSendMessage()}
      className="chatwindow-message-input"
    />
    <button
      type="button"
      aria-label="Send message"
      className="chatwindow-send-btn"
      onClick={onSendMessage}
    >
      <FontAwesomeIcon icon={faPaperPlane} className="chatwindow-send-icon" />
    </button>
  </div>
);

export default ChatComposer;
