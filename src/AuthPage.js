import React, { useState } from 'react';
import service from './service.js';

// דף אחד שמשמש גם להתחברות (mode="login") וגם להרשמה (mode="register")
function AuthPage({ mode }) {
  const isLogin = mode === 'login';
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      if (isLogin) {
        await service.login(username, password);
      } else {
        await service.register(username, password);
      }
      window.location.href = '/'; // הצלחה -> מעבר לרשימת המשימות
    } catch (err) {
      const status = err.response?.status;
      if (status === 401) setError("שם משתמש או סיסמה שגויים");
      else if (status === 409) setError("שם המשתמש כבר תפוס");
      else if (status === 400) setError("יש למלא שם משתמש וסיסמה");
      else setError("אירעה שגיאה, נסי שוב");
    }
  }

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <form onSubmit={handleSubmit}>
          <input className="new-todo" placeholder="שם משתמש" dir="rtl" autoFocus
            value={username} onChange={(e) => setUsername(e.target.value)} />
          <input className="new-todo" placeholder="סיסמה" type="password" dir="rtl"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" style={styles.button}>
            {isLogin ? "התחברות" : "הרשמה"}
          </button>
        </form>
      </header>
      {error && <p style={styles.error}>{error}</p>}
      <p style={styles.switch}>
        {isLogin
          ? <>אין לך משתמש? <a href="/register">להרשמה</a></>
          : <>יש לך כבר משתמש? <a href="/login">להתחברות</a></>}
        <br />
        <a href="/">כניסה כאורח, בלי התחברות</a>
      </p>
    </section>
  );
}

const styles = {
  button: { width: "100%", padding: "14px", fontSize: "20px", cursor: "pointer", background: "#b83f45", color: "white", border: "none" },
  error: { color: "#b83f45", textAlign: "center", padding: "10px", direction: "rtl" },
  switch: { textAlign: "center", padding: "15px", direction: "rtl" }
};

export default AuthPage;
