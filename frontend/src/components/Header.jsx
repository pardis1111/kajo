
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
          کاجو
        </NavLink>

        {/* Navigation */}
        <nav className="main-nav kajo-nav">
          <NavLink to="/" end>خانه</NavLink>
          <NavLink to="/discover">کشف سرگرمی‌ها</NavLink>
          <NavLink to="/learning">یادگیری</NavLink>
          <NavLink to="/shop">فروشگاه</NavLink>
          <NavLink to="/community">اجتماع</NavLink>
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
