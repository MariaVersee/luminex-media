import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Шрифты — файлы внутри проекта (node_modules), а не Google Fonts.
// Импортируем только нужные начертания (weights), чтобы не грузить лишнее.
import '@fontsource/firago/400.css';
import '@fontsource/firago/500.css';
import '@fontsource/firago/600.css';
import '@fontsource/firago/700.css';
import '@fontsource/unbounded/600.css';
import '@fontsource/unbounded/700.css';

import './styles/index.css';
import App from './app/App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
