import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
//import NotFound from './NotFound';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
