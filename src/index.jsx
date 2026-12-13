import ReactDOM from 'react-dom/client';
import { io } from 'socket.io-client';
import init from './init.jsx';

const socket = io();
const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(init(socket));
