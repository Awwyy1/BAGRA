
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Шрифты лежат на нашем сервере, а не на Google Fonts: сайт не зависит от зарубежных сервисов.
// Браузер скачивает только нужные наборы символов (кириллица/латиница).
import '@fontsource/unbounded/300.css';
import '@fontsource/unbounded/700.css';
import '@fontsource/unbounded/900.css';
import '@fontsource/manrope/300.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
// Рендерим без StrictMode: двойной запуск эффектов в dev ломает Lenis
root.render(<App />);
