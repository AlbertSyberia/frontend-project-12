import './instrumentBugsink';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';

import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import './styles.css';

import ChatNavigate from './app/routes';
import ChatHeader from './pages/ChatHeader';

const App = () => (
  <MantineProvider>
    <Notifications />
    <BrowserRouter>
      <ChatHeader />
      <ChatNavigate />
    </BrowserRouter>
  </MantineProvider>
);

export default App;
