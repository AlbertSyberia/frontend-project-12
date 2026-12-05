import ReactDOM from "react-dom/client";

import init from './init.jsx';
import { getSocket } from './socket';

const app = async () => {
  const root = ReactDOM.createRoot(document.querySelector('#root'));
  root.render(await init(getSocket()));
};

app();