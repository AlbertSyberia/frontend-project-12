import { BrowserRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';

import ChatNavigate from './app/routes';

const App = () => {
  return (
    <MantineProvider>
      <BrowserRouter>
          <ChatNavigate />
      </BrowserRouter>
    </MantineProvider>
  );
};

export default App;
