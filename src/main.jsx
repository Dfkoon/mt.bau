import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { BookmarksProvider } from './contexts/BookmarksContext';

if (window.top !== window.self) {
  window.top.location = window.self.location;
}

if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  const cacheResetKey = 'makanak-local-cache-reset-v2';
  if (!sessionStorage.getItem(cacheResetKey)) {
    sessionStorage.setItem(cacheResetKey, '1');
    Promise.all([
      window.navigator.serviceWorker?.getRegistrations().then(registrations =>
        Promise.all(registrations.map(registration => registration.unregister()))
      ),
      window.caches?.keys().then(cacheNames =>
        Promise.all(cacheNames.map(cacheName => caches.delete(cacheName)))
      )
    ]).then(() => window.location.reload());
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <BookmarksProvider>
          <App />
        </BookmarksProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
)

