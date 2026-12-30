import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import './styles/theme.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/students.css';
import './styles/forms.css';
import './styles/profile.css';
import './styles/dashboard.css';
import './styles/settings.css';
import './styles/overlays.css';
import './styles/landing.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
);
