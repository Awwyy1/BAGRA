import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

// Используется только при сборке (см. prerender в vite.config.ts)
export function render(): string {
  return renderToString(<App />);
}
