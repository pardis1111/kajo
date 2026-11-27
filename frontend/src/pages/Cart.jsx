
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Cart() {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kajo-cart') || '[]')
    } catch {
      return []
    }
  })

 function updateCart(nextItems) {
  setItems(nextItems)

  localStorage.setItem(
    'kajo-cart',
    JSON.stringify(nextItems)
  )

  window.dispatchEvent(new Event('cartUpdated'))
}

  function changeQuantity(id, amount) {
    const updatedItems = items
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter((item) => item.quantity > 0)

    updateCart(updatedItems)
  }

  function removeItem(id) {
    updateCart(items.filter((item) => item.id !== id))
  }

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <main className="cart-page" dir="rtl">
      <span className="eyebrow">سبد خرید کاجو</span>
      <h1>محصولات انتخاب‌شده تو</h1>

      {items.length === 0 ? (
        <div className="empty-cart">
          <span>🛍️</span>
          <h2>سبد خریدت هنوز خالی است.</h2>
          <p>می‌توانی از فروشگاه کاجو محصولات دست‌ساز را کشف کنی.</p>
          <Link to="/shop" className="primary-button">
            رفتن به فروشگاه
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-item-icon">{item.icon}</div>

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.price.toLocaleString('fa-IR')} تومان</p>
                </div>

                <div className="quantity-controls">
                  <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                </div>

                <button
                  className="remove-item"
                  onClick={() => removeItem(item.id)}
                >
                  حذف
                </button>
              </article>
            ))}
          </div>

          <div className="cart-summary">
            <h2>خلاصه سفارش</h2>
            <div>
              <span>تعداد محصولات</span>
              <strong>
                {items.reduce((sum, item) => sum + item.quantity, 0)}
              </strong>
            </div>
            <div>
              <span>مبلغ کل</span>
              <strong>{total.toLocaleString('fa-IR')} تومان</strong>
            </div>
            <button
              className="checkout-button"
              onClick={() => alert('اتصال پرداخت در مرحله راه‌اندازی بک‌اند انجام می‌شود.')}
            >
              ادامه فرایند خرید
            </button>
          </div>
        </>
      )}
    </main>
  )
}

export default Cart
