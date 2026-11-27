
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { hobbies } from '../data/hobbies'

function Home() {
  const [search, setSearch] = useState('')

  const filteredHobbies = hobbies.filter((hobby) =>
    `${hobby.title} ${hobby.description}`.includes(search.trim())
  )

  return (
    <main dir="rtl">

      
{/* Hero */}
<section className="hero kajo-hero">
  <div className="hero-content kajo-hero-content">
    <span className="eyebrow">به دنیای گرم و خلاق کاجو خوش آمدی</span>

    <h1>
      از یک علاقه کوچک،
      <span> یک دنیای تازه بساز!</span>
    </h1>

    <p>
      اینجا می‌توانی علاقه‌هایت را کشف کنی، مهارت‌های تازه یاد بگیری،
      با دستان خودت آثار زیبا خلق کنی و آن‌ها را با دیگران به اشتراک بگذاری.
    </p>

    <div className="hero-actions">
      <Link to="/discover" className="primary-button">
        شروع ماجراجویی
      </Link>

      <Link to="/learning" className="secondary-button">
        دنیای آموزش
      </Link>
    </div>

    <div className="hero-motto">
      <span>Learn</span>
      <i>·</i>
      <span>Create</span>
      <i>·</i>
      <span>Share</span>
      <i>·</i>
      <span>Sell</span>
    </div>
  </div>

  <div className="hero-art kajo-hero-art">
    <div className="hero-decoration hero-decoration-one">✦</div>
    <div className="hero-decoration hero-decoration-two">♡</div>

    <img
      src="/images/fox-hero.png"
      alt="روباه بامزه کاجو در کنار کلاف‌های کاموا و وسایل هنری"
      className="kajo-fox-image"
    />

    <div className="art-note kajo-fox-note">
      <span>✦</span>
      هر اثر، داستانی برای گفتن دارد
    </div>
  </div>
</section>


      {/* Hobbies */}
      <section className="intro-section">
        <div className="section-heading">
          <span className="eyebrow">شروع یک تجربه تازه</span>
          <h2>کدام سرگرمی به دنیای تو نزدیک‌تر است؟</h2>
          <p>علاقه‌ات را جست‌وجو کن و مسیر تازه‌ای برای خلاقیت پیدا کن.</p>
        </div>

        <div className="home-hobby-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="مثلاً بافتنی، نقاشی یا سفالگری..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="جست‌وجوی سرگرمی"
          />
          {search && (
            <button onClick={() => setSearch('')} type="button">
              پاک کردن
            </button>
          )}
        </div>

        <p className="home-search-count">
          {filteredHobbies.length === 0
            ? 'سرگرمی موردنظرت پیدا نشد.'
            : `${filteredHobbies.length} سرگرمی برای کشف کردن`}
        </p>

        <div className="hobby-grid">
          {filteredHobbies.map((hobby) => (
            <article className={`hobby-card ${hobby.color}`} key={hobby.id}>
              <div className="hobby-icon">{hobby.icon}</div>
              <h3>{hobby.title}</h3>
              <p>{hobby.description}</p>

              <Link to="/discover" className="home-hobby-link">
                کشف این سرگرمی ←
              </Link>
            </article>
          ))}
        </div>

        <div className="home-section-action">
          <Link to="/discover" className="outline-button">
            مشاهده همه سرگرمی‌ها
          </Link>
        </div>
      </section>

      {/* Steps */}
      <section className="steps-section">
        <div className="section-heading">
          <span className="eyebrow">مسیر کاجو</span>
          <h2>از علاقه تا خلق یک اثر</h2>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span>۰۱</span>
            <h3>یاد بگیر</h3>
            <p>مهارت تازه‌ای پیدا کن و قدم‌به‌قدم پیش برو.</p>
          </div>

          <div className="step-card">
            <span>۰۲</span>
            <h3>خلق کن</h3>
            <p>ایده‌هایت را به آثار دست‌ساز تبدیل کن.</p>
          </div>

          <div className="step-card">
            <span>۰۳</span>
            <h3>به اشتراک بگذار</h3>
            <p>آثارت را با دیگر علاقه‌مندان به اشتراک بگذار.</p>
          </div>

          <div className="step-card">
            <span>۰۴</span>
            <h3>بفروش</h3>
            <p>محصولاتت را در فروشگاه کاجو عرضه کن.</p>
          </div>
        </div>
      </section>

      {/* Kajo Features */}
      <section className="home-features">
        <div className="section-heading">
          <span className="eyebrow">چرا کاجو؟</span>
          <h2>بیشتر از یک سرگرمی ساده</h2>
          <p>کاجو فضایی برای یادگیری، ساختن و ارتباط با آدم‌های خلاق است.</p>
        </div>

        <div className="home-features-grid">
          <article className="home-feature-card">
            <span>🌱</span>
            <h3>یادگیری هدفمند</h3>
            <p>با مسیرهای آموزشی، از اولین قدم تا خلق آثار تازه پیش برو.</p>
          </article>

          <article className="home-feature-card">
            <span>🧵</span>
            <h3>تجربه خلاقانه</h3>
            <p>ایده‌هایت را به دست‌سازه‌هایی واقعی و منحصربه‌فرد تبدیل کن.</p>
          </article>

          <article className="home-feature-card">
            <span>🤎</span>
            <h3>جامعه همراه</h3>
            <p>با افراد هم‌علاقه آشنا شو و تجربه‌هایت را به اشتراک بگذار.</p>
          </article>
        </div>
      </section>

      {/* Shop */}
      <section className="shop-section">
        <div>
          <span className="eyebrow">بازار خلاقیت</span>
          <h2>دست‌سازه‌هایی با داستانی خاص</h2>
          <p>محصولات خلاقانه را ببین و از سازندگان مستقل حمایت کن.</p>
        </div>

        <Link to="/shop" className="primary-button">
          ورود به فروشگاه
        </Link>
      </section>

      {/* Learning CTA */}
      <section className="home-learning-cta">
        <span className="eyebrow">هر مهارتی از یک قدم شروع می‌شود</span>
        <h2>آماده‌ای چیزی تازه یاد بگیری؟</h2>
        <p>
          اولین دوره‌ات را پیدا کن و خلاقیتت را به تجربه‌ای واقعی تبدیل کن.
        </p>
        <Link to="/learning" className="primary-button">
          دیدن دوره‌های آموزشی
        </Link>
      </section>

      {/* Join Kajo */}
      <section className="home-join">
        <div>
          <span className="eyebrow">به جمع خلاق‌ها بپیوند</span>
          <h2>داستان خلاقانه تو از اینجا شروع می‌شود.</h2>
          <p>
            در کاجو عضو شو، علاقه‌هایت را دنبال کن و بخشی از یک جامعه خلاق باش.
          </p>
        </div>

        <Link to="/register" className="join-button">
          ساخت حساب کاربری
        </Link>
      </section>

    </main>
  )
}

export default Home
