import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import AuthPage from './AuthPage';

// בחירת הדף לפי הכתובת בדפדפן
const path = window.location.pathname;
let page;
if (path === '/login') page = <AuthPage mode="login" />;
else if (path === '/register') page = <AuthPage mode="register" />;
else page = <App />;

createRoot(document.getElementById('root')).render(page);
