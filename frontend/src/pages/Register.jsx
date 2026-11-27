
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (password !== confirmPassword) {
      alert('رمز عبور و تکرار آن یکسان نیستند.')
      return
    }

    alert('قابلیت ثبت‌نام در مرحله اتصال به سرور فعال خواهد شد.')
  }

  return (
    <main className="auth-page" dir="rtl">
      <section className="auth-card">
        <span className="eyebrow">به دنیای کاجو خوش آمدی</span>

        <h1>ساخت حساب کاربری</h1>

        <p>
          به جمع خلاق کاجو بپیوند و مسیر ساختن را شروع کن.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="register-name">نام و نام خانوادگی</label>
          <input
            id="register-name"
            type="text"
            placeholder="نام خود را وارد کن"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label htmlFor="register-email">ایمیل</label>
          <input
            id="register-email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="register-password">رمز عبور</label>
          <input
            id="register-password"
            type="password"
            placeholder="حداقل ۸ کاراکتر"
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <label htmlFor="confirm-password">تکرار رمز عبور</label>
          <input
            id="confirm-password"
            type="password"
            placeholder="رمز عبور را دوباره وارد کن"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />

          <button type="submit">ایجاد حساب کاربری</button>
        </form>

        <div className="auth-switch">
          قبلاً عضو کاجو شده‌ای؟
          <Link to="/login">ورود به حساب</Link>
        </div>
      </section>
    </main>
  )
}

export default Register
