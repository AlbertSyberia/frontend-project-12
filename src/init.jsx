
import { QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx';
import { queryClient } from './queryClient';
import SocketProvider from './components/SocketProvider.jsx';
import i18next from './i18next';
console.log('t:', i18next.t('common.chatName'), i18next.store.data);
console.log('ru keys:', Object.keys(i18next.store.data.ru.translation ?? {}));
console.log('common:', i18next.store.data.ru.translation?.common);
const init = () => (
  <QueryClientProvider client={queryClient}>
    <SocketProvider>
      <App />
    </SocketProvider>
  </QueryClientProvider>
);

export default init;
