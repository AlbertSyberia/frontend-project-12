import { QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx';
import { queryClient } from './queryClient';
import SocketProvider from './components/SocketProvider.jsx';

const init = () => (
  <QueryClientProvider client={queryClient}>
    <SocketProvider>
      <App />
    </SocketProvider>
  </QueryClientProvider>
);

export default init;
