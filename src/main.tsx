import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import '@fontsource-variable/cinzel';
import '@fontsource-variable/plus-jakarta-sans';
import './index.css';
import './citadel.css';
import { startGamepadMenuNav } from './game/gamepadMenu';

startGamepadMenuNav();

createRoot(document.getElementById('root')!).render(<App />);
