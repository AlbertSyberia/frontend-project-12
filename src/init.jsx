import { QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx';
import { createQueryClient } from './queryClient';
import SocketProvider from './components/SocketProvider.jsx';
import { useAuthStore } from './store/useAuthStore';
import { useChatStore } from './store/useChatStore';
import './i18next';

const init = (socket) => {
  useAuthStore.getState().endSession();
  useChatStore.getState().setActiveChannel(null);
  useChatStore.getState().closeModal();

  const queryClient = createQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <SocketProvider socket={socket}>
        <App />
      </SocketProvider>
    </QueryClientProvider>
  );
};

export default init;
