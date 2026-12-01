import { Routes, Route } from 'react-router-dom';

import LoginPage from '../pages/LoginPage';
import NotFound from '../pages/NotFound';
import ChatPage from '../pages/ChatPage';

const ChatNavigate = () => {
  return (
    <Routes>
      <Route path="/" element={<ChatPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default ChatNavigate;
