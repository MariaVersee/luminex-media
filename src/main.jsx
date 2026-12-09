import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// შრიფტები პროექტის შიგნითაა (node_modules) და არა Google Fonts-ზე - მხოლოდ საჭირო სისქეები
import '@fontsource/firago/400.css';
import '@fontsource/firago/500.css';
import '@fontsource/firago/600.css';
import '@fontsource/firago/700.css';
import '@fontsource/unbounded/600.css';
import '@fontsource/unbounded/700.css';

import './styles/index.css';
// თარგმანებს App-მდე ვრთავთ - პირველ რენდერზე ენა უკვე არჩეულია
import './i18n';
import App from './app/App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
