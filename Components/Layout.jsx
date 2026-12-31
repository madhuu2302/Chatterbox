import { useState } from 'react';

import Sidebar from './Sidebar';
import ChatListItem from './ChatListItem';
import ChatHeader from './ChatHeader';
import MessageBubble from './MessageBubble';

function Layout() {

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hello! Welcome to MelodyMate.',
      sender: 'ai',
      time: '10:30 AM'
    },
    {
      id: 2,
      text: 'Suggest some romantic songs.',
      sender: 'user',
      time: '10:31 AM'
    },
    {
      id: 3,
      text: 'Sure! I can suggest some beautiful romantic songs.',
      sender: 'ai',
      time: '10:32 AM'
    }
  ]);

  const [input, setInput] = useState('');

  const sendMessage = () => {

    if (input.trim() === '') return;

    const newMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
      time: new Date().toLocaleTimeString()
    };

    setMessages([...messages, newMessage]);

    setInput('');
  };

  return (
    <div className="app-layout">

      <Sidebar />

      <div className="main-chat">

        <ChatHeader name="Melody AI" />

        <div className="chat-messages">

          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              text={message.text}
              sender={message.sender}
              time={message.time}
            />
          ))}

        </div>

        <div className="message-input">

          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={sendMessage}>
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default Layout;