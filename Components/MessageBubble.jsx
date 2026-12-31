function MessageBubble({ text, sender, time }) {

  return (
    <div className={`message ${sender}`}>

      <p>{text}</p>

      <span>{time}</span>

    </div>
  );
}

export default MessageBubble;