import { QueryClientProvider } from '@tanstack/react-query';
import App from "./App.jsx";
import { queryClient } from './queryClient';

const init = async () => {
  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
)
};

export default init;