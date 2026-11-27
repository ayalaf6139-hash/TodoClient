import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import AuthPage from './AuthPage';

// בחירת הדף לפי הכתובת בדפדפן
const path = window.location.pathname;
let page;
if (path === '/login') page = <AuthPage mode="login" />;
else if (path === '/register') page = <AuthPage mode="register" />;
else page = <App />;

ReactDOM.render(page, document.getElementById('root'));
