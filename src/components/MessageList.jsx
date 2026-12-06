const MessageList = ({ messages }) => (
  <div className="messages" style={{padding: '20px'}}>
    <div style={{ backgroundColor: '#f8f9fa',}}></div>
    <div style={{  width: '160vh', height:' 60vh', overflow: 'auto'}}>
    {messages.map((message) => (
        <p key={message.id}>{`${message.username}: ${message.body}`}</p>
    ))}
    </div>
  </div>
);

export default MessageList;
