const MessageList = ({ messages }) => (
  <div className="messages">
    <div className="message-scroll">
    {messages.map((message) => (
        <p key={message.id}>{`${message.username}: ${message.body}`}</p>
    ))}
    </div>
  </div>
);

export default MessageList;
