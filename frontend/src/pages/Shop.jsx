
import { useState } from 'react'

const products = [
  {
    id: 1,
    name: 'عروسک دست‌بافت',
    category: 'بافتنی',
    price: 450000,
    icon: '🧸',
    description: 'عروسک دست‌بافت با نخ نرم و لطیف',
  },
  {
    id: 2,
    name: 'گلدان سرامیکی',
    category: 'سفال',
    price: 680000,
    icon: '🏺',
    description: 'گلدان دست‌ساز با طراحی مینیمال',
  },
  {
    id: 3,
    name: 'شمع معطر',
    category: 'شمع‌سازی',
    price: 320000,
    icon: '🕯️',
    description: 'شمع دست‌ساز با رایحه آرامش‌بخش',
  },
  {
    id: 4,
    name: 'تابلوی نقاشی',
    category: 'نقاشی',
    price: 750000,
    icon: '🎨',
    description: 'اثر هنری دست‌ساز برای فضای خانه',
  },
  {
    id: 5,
    name: 'کیف قلاب‌بافی',
    category: 'بافتنی',
    price: 590000,
    icon: '👜',
    description: 'کیف دست‌بافت با طراحی خاص',
  },
  {
    id: 6,
    name: 'ماگ سرامیکی',
    category: 'سفال',
    price: 390000,
    icon: '☕',
    description: 'ماگ سرامیکی ساخته‌شده با دست',
  },
]

const categories = [
  'همه محصولات',
  'بافتنی',
  'سفال',
  'شمع‌سازی',
  'نقاشی',
]

function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('همه محصولات')
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  function addToCart(product) {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem('kajo-cart') || '[]'
      )

      const existingProduct = savedCart.find(
        (item) => item.id === product.id
      )

      let updatedCart

      if (existingProduct) {
        updatedCart = savedCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        updatedCart = [
          ...savedCart,
          { ...product, quantity: 1 },
        ]
      }

      localStorage.setItem('kajo-cart', JSON.stringify(updatedCart))
      window.dispatchEvent(new Event('cartUpdated'))

      setMessage(`${product.name} به سبد خرید اضافه شد.`)

    } catch {
      setMessage('مشکلی در افزودن محصول به سبد خرید پیش آمد.')
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'همه محصولات' ||
      product.category === selectedCategory

    const matchesSearch =
      product.name.includes(search.trim())

    return matchesCategory && matchesSearch
  })

  return (
    <main className="shop-page" dir="rtl">
      <section className="shop-heading">
        <span className="eyebrow">بازار خلاقیت کاجو</span>
        <h1>محصولات دست‌ساز، با داستانی خاص</h1>
        <p>
          آثار خلاقانه سازندگان مستقل را کشف کن و از هنر دست حمایت کن.
        </p>
      </section>

      <section className="shop-tools">
        <input
          type="search"
          placeholder="نام محصول مورد نظرت را جست‌وجو کن..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? 'category-button selected'
                  : 'category-button'
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {message && (
        <p className="cart-message" role="status">
          {message}
        </p>
      )}

      <section className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-art">
                <span>{product.icon}</span>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h2>{product.name}</h2>
                <p>{product.description}</p>

                <div className="product-bottom">
                  <strong>
                    {product.price.toLocaleString('fa-IR')} تومان
                  </strong>

                  <button
                    className="product-button"
                    onClick={() => addToCart(product)}
                  >
                    افزودن به سبد خرید
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <p className="empty-products">
            محصولی با این مشخصات پیدا نشد.
          </p>
        )}
      </section>
    </main>
  )
}

export default Shop
