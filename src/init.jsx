import { QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx';
import { createQueryClient } from './queryClient';
import SocketProvider from './components/SocketProvider.jsx';
import { useChatStore } from './store/useChatStore';
import { resetSocket } from './socket';
import './i18next';

const init = () => {
  resetSocket();
  useChatStore.getState().setActiveChannel(null);
  useChatStore.getState().closeModal();

  const queryClient = createQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <SocketProvider>
        <App />
      </SocketProvider>
    </QueryClientProvider>
  );
};

export default init;
