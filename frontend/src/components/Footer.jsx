
function Footer() {
  return (
    <footer className="site-footer" dir="rtl">
      <div className="footer-inner">

        <div className="footer-top">

          <div className="footer-brand">
            <a href="/" className="logo">کاجو</a>
            <p>
              دنیایی برای کشف علاقه‌ها، یادگیری مهارت‌های تازه
              و تبدیل ایده‌ها به آثار دست‌ساز.
            </p>
            <span className="footer-motto">
              Learn · Create · Share · Sell
            </span>
          </div>

          <div className="footer-column">
            <h3>کشف و یادگیری</h3>
            <a href="/discover">کشف علاقه‌ها</a>
            <a href="/learning">دنیای آموزش</a>
            <a href="/learning">مسیرهای یادگیری</a>
            <a href="/community">ایده‌های خلاقانه</a>
          </div>

          <div className="footer-column">
            <h3>بازار کاجو</h3>
            <a href="/shop">فروشگاه محصولات</a>
            <a href="/cart">سبد خرید</a>
            <a href="/register">شروع فروشندگی</a>
          </div>

          <div className="footer-column">
            <h3>درباره کاجو</h3>
            <a href="/about">داستان کاجو</a>
            <a href="/about">مأموریت و ارزش‌های ما</a>
            <a href="/community">جامعه کاجو</a>
          </div>

          <div className="footer-column">
            <h3>راهنما و پشتیبانی</h3>
            <a href="/faq">سؤالات متداول</a>
            <a href="/contact">تماس با ما</a>
            <a href="/privacy">حریم خصوصی</a>
            <a href="/terms">قوانین و مقررات</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© تمام حقوق برای کاجو محفوظ است.</p>
          <p>ساخته‌شده با عشق به خلاقیت ♥</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
