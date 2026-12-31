import './ChatHeader.css';
import logo from '../assets/melodymate-logo.webp';

function ChatHeader() {
  return (
    <div className="chat-header">

      <div className="header-profile">
        <img src={logo} alt="MelodyMate AI" />

        <div className="header-info">
          <h2>Melody AI</h2>
          <p>
            <span className="online-dot"></span>
            Online - Ready to play music
          </p>
        </div>
      </div>

      <div className="header-actions">
        <button>⋮</button>
      </div>

    </div>
  );
}

export default ChatHeader;