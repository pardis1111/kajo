
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    alert('قابلیت ورود کاربران در مرحله اتصال به سرور فعال خواهد شد.')
  }

  return (
    <main className="auth-page" dir="rtl">
      <section className="auth-card">
        <span className="eyebrow">خوش برگشتی به کاجو</span>
        <h1>ورود به حساب کاربری</h1>
        <p>برای ادامه مسیر خلاقانه‌ات وارد حساب خودت شو.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">ایمیل</label>
          <input
            id="login-email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="login-password">رمز عبور</label>
          <input
            id="login-password"
            type="password"
            placeholder="رمز عبور خود را وارد کن"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit">ورود</button>
        </form>

        <div className="auth-switch">
          حساب کاربری نداری؟
          <Link to="/register">ثبت‌نام در کاجو</Link>
        </div>
      </section>
    </main>
  )
}

export default Login
