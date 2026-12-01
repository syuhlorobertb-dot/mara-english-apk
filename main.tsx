import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

try {
  registerSW({
    immediate: true,
    onOfflineReady() {
      // App shell and bundled mara-data.json are cached for offline use
    },
  });
} catch {
  // Ignore if service workers are disabled in the host WebView
}

createRoot(document.getElementById('root')!).render(<App />);
