
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    function updateCartCount() {
      try {
        const cart = JSON.parse(
          localStorage.getItem('kajo-cart') || '[]'
        )

        const count = cart.reduce(
          (total, item) => total + item.quantity,
          0
        )

        setCartCount(count)
      } catch {
        setCartCount(0)
      }
    }

    updateCartCount()
    window.addEventListener('cartUpdated', updateCartCount)

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount)
    }
  }, [])

  return (
    <header className="site-header kajo-header" dir="rtl">
      <div className="header-inner">

        {/* Logo */}
        <NavLink to="/" className="logo kajo-logo">
         <svg
          className="kajo-leaf-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          >
        <path d="M20 4C11 4 5 7 5 14c0 3.3 2.2 5 5 5 7 0 10-7 10-15Z" />
        <path d="M3 21c3-5 7-8 13-11" />
        </svg>
        <span>کاجو</span>
        </NavLink>

        <nav className="main-nav kajo-nav">
  <NavLink to="/" end>
    <span className="nav-icon">⌂</span>
    خانه
  </NavLink>

  <NavLink to="/discover">
    <span className="nav-icon">✿</span>
    کشف سرگرمی‌ها
  </NavLink>

  <NavLink to="/learning">
    <span className="nav-icon">✎</span>
    یادگیری
  </NavLink>

  <NavLink to="/shop">
    <span className="nav-icon">♧</span>
    فروشگاه
  </NavLink>

  <NavLink to="/community">
    <span className="nav-icon">♡</span>
    اجتماع
  </NavLink>
</nav>

        {/* Header Actions */}
        <div className="header-actions kajo-header-actions">

          <NavLink to="/cart" className="cart-button kajo-cart-button">
            <span>🛍️</span>
            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount.toLocaleString('fa-IR')}
              </span>
            )}
          </NavLink>

          <NavLink to="/login" className="header-auth-button">
            <span>ورود / ثبت‌نام</span>
            <span className="auth-icon">♙</span>
          </NavLink>

        </div>
      </div>
    </header>
  )
}

export default Header
