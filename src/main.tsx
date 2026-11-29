import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { TechStackShowcase } from './components/TechStackShowcase';
import './components/tech-stack.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <>
      <App />
      <TechStackShowcase />
    </>
  </StrictMode>,
);
