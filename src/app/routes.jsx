import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';

import LoginPage from '../pages/LoginPage';
import NotFound from '../pages/NotFound';
import ChatPage from '../pages/ChatPage';

const AppRoach = () => {
  return (
    <Routes>
      <Route path="/" element={<ChatPage />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoach;
