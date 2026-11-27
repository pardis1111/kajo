


import './About.css'
function About() {
  return (
    <main className="about-page" dir="rtl">

      <section className="about-hero">
        <span className="about-eyebrow">داستان کاجو</span>

        <h1>
          هر علاقه‌ای می‌تواند
          <br />
          شروع یک دنیای تازه باشد.
        </h1>

        <p>
          کاجو جایی است برای کشف علاقه‌ها، یادگیری مهارت‌های تازه
          و تبدیل ایده‌های کوچک به تجربه‌ها و آثار ارزشمند.
        </p>
      </section>

      <section className="about-story">
        <div className="about-story-content">
          <span className="about-eyebrow">ما به خلاقیت باور داریم</span>
          <h2>کاجو چرا به وجود آمد؟</h2>

          <p>
            گاهی یک علاقه کوچک، مثل بافتن، سفالگری، نقاشی یا ساخت
            یک وسیله دست‌ساز، می‌تواند آغاز یک مسیر الهام‌بخش باشد.
          </p>

          <p>
            کاجو با این ایده شکل گرفت که همه افراد باید فرصت داشته
            باشند علاقه‌های خود را کشف کنند، مهارت بیاموزند،
            چیزی با دستان خود خلق کنند و نتیجه تلاششان را با دیگران
            به اشتراک بگذارند.
          </p>

          <p>
            ما می‌خواهیم فاصله میان یادگیری، خلق کردن و عرضه آثار
            دست‌ساز را کمتر کنیم.
          </p>
        </div>
      </section>

      <section className="about-mission">
        <span className="about-eyebrow">هدف ما</span>
        <h2>تبدیل علاقه به تجربه، مهارت و فرصت</h2>
        <p>
          مأموریت کاجو ایجاد فضایی برای یادگیری خلاقانه،
          تجربه کردن، ارتباط میان افراد و رشد اقتصاد محصولات دست‌ساز است.
        </p>
      </section>

      <section className="about-values">
        <span className="about-eyebrow">چهار اصل کاجو</span>
        <h2>از علاقه تا خلق ارزش</h2>

        <div className="about-values-grid">
          <article className="about-value-card">
            <span>01</span>
            <h3>یاد بگیر</h3>
            <p>مهارت‌های تازه کشف کن و قدم‌به‌قدم یاد بگیر.</p>
          </article>

          <article className="about-value-card">
            <span>02</span>
            <h3>خلق کن</h3>
            <p>ایده‌هایت را به آثار واقعی و دست‌ساز تبدیل کن.</p>
          </article>

          <article className="about-value-card">
            <span>03</span>
            <h3>به اشتراک بگذار</h3>
            <p>تجربه‌ها و ساخته‌هایت را با جامعه کاجو به اشتراک بگذار.</p>
          </article>

          <article className="about-value-card">
            <span>04</span>
            <h3>بفروش</h3>
            <p>آثار خود را عرضه کن و از خلاقیتت فرصت بساز.</p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <h2>جای تو در دنیای کاجو خالی است!</h2>
        <p>با یک علاقه کوچک شروع کن و مسیر خلاقانه خودت را بساز.</p>
        <a href="/discover">کشف علاقه‌ها</a>
      </section>

    </main>
  )
}

export default About
