
import { useState } from 'react'

const initialPosts = [
  {
    id: 1,
    name: 'سارا',
    title: 'اولین عروسک قلاب‌بافی من',
    category: 'بافتنی',
    description: 'بعد از چند جلسه تمرین بالاخره اولین عروسکم را ساختم!',
    icon: '🧸',
    likes: 24,
  },
  {
    id: 2,
    name: 'نگار',
    title: 'گلدان سفالی دست‌ساز',
    category: 'سفال',
    description: 'این گلدان را با دست شکل دادم و با رنگ طبیعی تزئین کردم.',
    icon: '🏺',
    likes: 36,
  },
  {
    id: 3,
    name: 'مریم',
    title: 'یک عصر با آبرنگ',
    category: 'نقاشی',
    description: 'این نقاشی کوچک حاصل تمرین ترکیب رنگ‌های گرم است.',
    icon: '🎨',
    likes: 18,
  },
  {
    id: 4,
    name: 'الناز',
    title: 'شمع‌های دست‌ساز',
    category: 'شمع‌سازی',
    description: 'چند شمع معطر برای هدیه دادن آماده کردم.',
    icon: '🕯️',
    likes: 42,
  },
  {
    id: 5,
    name: 'رها',
    title: 'کیف قلاب‌بافی',
    category: 'بافتنی',
    description: 'این کیف را با رنگ مورد علاقه‌ام بافتم.',
    icon: '👜',
    likes: 31,
  },
  {
    id: 6,
    name: 'هانیه',
    title: 'ماگ سرامیکی',
    category: 'سفال',
    description: 'یک ماگ ساده که با دست ساخته و رنگ‌آمیزی کردم.',
    icon: '☕',
    likes: 27,
  },
]

const categories = [
  'همه آثار',
  'بافتنی',
  'سفال',
  'نقاشی',
  'شمع‌سازی',
]

function Community() {
  const [posts, setPosts] = useState(initialPosts)
  const [category, setCategory] = useState('همه آثار')
  const [likedPosts, setLikedPosts] = useState([])

  const filteredPosts = posts.filter((post) => {
    return category === 'همه آثار' || post.category === category
  })

  function toggleLike(postId) {
    const alreadyLiked = likedPosts.includes(postId)

    setLikedPosts((previous) =>
      alreadyLiked
        ? previous.filter((id) => id !== postId)
        : [...previous, postId]
    )

    setPosts((previous) =>
      previous.map((post) =>
        post.id === postId
          ? { ...post, likes: post.likes + (alreadyLiked ? -1 : 1) }
          : post
      )
    )
  }

  return (
    <main className="community-page" dir="rtl">
      <section className="community-heading">
        <span className="eyebrow">جامعه خلاق کاجو</span>
        <h1>اینجا خلاقیت به اشتراک گذاشته می‌شود.</h1>
        <p>
          آثار هنری دیگران را ببین، ایده بگیر و از مسیر خلاقیت خودت لذت ببر.
        </p>
      </section>

      <section className="community-intro">
        <div>
          <h2>گالری آثار خلاقانه</h2>
          <p>بخشی از دنیای رنگارنگ سازندگان کاجو</p>
        </div>
        <button
          className="share-art-button"
          onClick={() =>
            alert('امکان ارسال اثر پس از راه‌اندازی حساب کاربری فعال می‌شود.')
          }
        >
          + اشتراک‌گذاری اثر
        </button>
      </section>

      <section className="community-filters">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? 'community-filter active' : 'community-filter'}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </section>

      <section className="community-grid">
        {filteredPosts.map((post) => (
          <article className="community-card" key={post.id}>
            <div className="community-art">
              <span>{post.icon}</span>
            </div>

            <div className="community-card-content">
              <span className="community-category">{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.description}</p>

              <div className="community-author">
                <span>ساخته‌شده توسط {post.name}</span>

                <button
                  className={likedPosts.includes(post.id) ? 'like-button liked' : 'like-button'}
                  onClick={() => toggleLike(post.id)}
                  aria-label="پسندیدن اثر"
                >
                  {likedPosts.includes(post.id) ? '♥' : '♡'} {post.likes}
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Community
