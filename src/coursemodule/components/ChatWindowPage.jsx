import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AfterNavbar from '../../components/AfterLoginNavbar';
import Footer from '../../HomePage/footer';
import ChatCourseSidebar from './chatwindow/ChatCourseSidebar';
import ConversationList from './chatwindow/ConversationList';
import ChatThread from './chatwindow/ChatThread';
import ChatComposer from './chatwindow/ChatComposer';
import { CONVERSATIONS, INITIAL_MESSAGE_MAP } from './chatwindow/chatData';
import './chatwindow/ChatWindowPage.css';

const ChatWindowPage = () => {
  const navigate = useNavigate();
  const [courseExpanded, setCourseExpanded] = useState(false);
  const [selectedUser, setSelectedUser] = useState(CONVERSATIONS[0]);
  const [messageText, setMessageText] = useState('');
  const [messageMap, setMessageMap] = useState(INITIAL_MESSAGE_MAP);

  const handleSendMessage = () => {
    if (!messageText.trim() || !selectedUser) return;
    const newMsg = {
      text: messageText,
      sender: 'me',
      time: `Today ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
    };
    setMessageMap((prev) => ({
      ...prev,
      [selectedUser.name]: [...(prev[selectedUser.name] || []), newMsg],
    }));
    setMessageText('');
  };

  const currentMessages = selectedUser ? messageMap[selectedUser.name] || [] : [];

  return (
    <div className="chatwindow-page">
      <AfterNavbar />

      <div className="chatwindow-main-wrapper">
        <ChatCourseSidebar
          courseExpanded={courseExpanded}
          onToggleCourse={() => setCourseExpanded((expanded) => !expanded)}
          onNavigateNotifications={() => navigate('/notifications')}
        />

        <div className="chatwindow-container">
          <div className="chatwindow-box">
            <ConversationList
              conversations={CONVERSATIONS}
              selectedUserId={selectedUser?.id}
              onSelectUser={setSelectedUser}
            />

            <div className="chatwindow-chat-area">
              {selectedUser && (
                <>
                  <ChatThread selectedUser={selectedUser} messages={currentMessages} />
                  <ChatComposer
                    messageText={messageText}
                    onChangeMessage={setMessageText}
                    onSendMessage={handleSendMessage}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ChatWindowPage;
