import axios from 'axios';

const TOKEN_KEY = 'token';

// Config Defaults - כתובת ה-API מוגדרת פעם אחת כברירת מחדל לכל הקריאות
// הכתובת מגיעה ממשתנה סביבה (קובץ .env לוקלית, או הגדרת Environment ב-Render)
axios.defaults.baseURL = process.env.REACT_APP_API_URL;

// Request interceptor - מצרף את הטוקן לכל קריאה שיוצאת ל-API
axios.interceptors.request.use(config => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - תופס כל שגיאה שחוזרת מה-API ורושם אותה ללוג
axios.interceptors.response.use(
  response => response,
  error => {
    console.error('API error:', error.response?.status, error.message);

    // 401 על בקשה שנשלח בה טוקן = הטוקן פג תוקף / לא תקין -> מעבר לדף לוגין
    // אורח (בלי טוקן) לא מועבר ללוגין, כדי שיוכל להישאר ברשימת האורחים
    // (וגם לא בקריאת login עצמה, שם 401 פירושו סיסמה שגויה ומוצגת הודעה בדף)
    const sentToken = !!error.config?.headers?.Authorization;
    if (error.response?.status === 401 && sentToken && !error.config.url.includes('/login')) {
      localStorage.removeItem(TOKEN_KEY);
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

const service = {
  // ===== הזדהות =====

  register: async (username, password) => {
    const result = await axios.post(`/register`, { username, password });
    localStorage.setItem(TOKEN_KEY, result.data.token);
  },

  login: async (username, password) => {
    const result = await axios.post(`/login`, { username, password });
    localStorage.setItem(TOKEN_KEY, result.data.token);
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    window.location.href = '/login';
  },

  isLoggedIn: () => !!localStorage.getItem(TOKEN_KEY),

  // ===== משימות =====

  getTasks: async () => {
    const result = await axios.get(`/items`);
    return result.data;
  },

  addTask: async (name) => {
    const result = await axios.post(`/items`, { name, isComplete: false });
    return result.data;
  },

  setCompleted: async (id, isComplete) => {
    const result = await axios.put(`/items/${id}`, { isComplete });
    return result.data;
  },

  deleteTask: async (id) => {
    await axios.delete(`/items/${id}`);
  }
};

export default service;
