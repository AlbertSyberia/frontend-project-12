import { BrowserRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css'
import './styles.css'
import './styles.css'

import ChatNavigate from './app/routes';
import ChatHeader from './pages/ChatHeader';

const App = () => {
  return (
    <MantineProvider>
      <BrowserRouter>
        <ChatHeader />
        <ChatNavigate />
      </BrowserRouter>
    </MantineProvider>
  );
};

export default App;
