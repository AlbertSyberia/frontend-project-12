import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';

import AppRoach from './app/routes';

const App = () => {
  return (
    <MantineProvider>
      <BrowserRouter>
          <AppRoach />
      </BrowserRouter>
    </MantineProvider>
  );
};

export default App;
