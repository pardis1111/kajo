
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const courses = [
  {
    id: 1,
    title: 'آموزش قلاب‌بافی از صفر',
    category: 'بافتنی',
    level: 'مبتدی',
    duration: '۶ جلسه',
    icon: '🧶',
    description: 'آشنایی با ابزار، نخ‌ها و بافت‌های پایه برای شروع قلاب‌بافی.',
    lessons: ['آشنایی با ابزار و نخ', 'یادگیری زنجیره و حلقه', 'بافت پایه و ساده', 'ساخت اولین اثر'],
  },
  {
    id: 2,
    title: 'مقدمات سفالگری',
    category: 'سفال',
    level: 'مبتدی',
    duration: '۵ جلسه',
    icon: '🏺',
    description: 'با ابزار و تکنیک‌های اولیه کار با گل آشنا شو.',
    lessons: ['آشنایی با گل و ابزار', 'آماده‌سازی گل', 'شکل‌دهی دستی', 'ساخت یک ظرف ساده'],
  },
  {
    id: 3,
    title: 'نقاشی آبرنگ',
    category: 'نقاشی',
    level: 'متوسط',
    duration: '۸ جلسه',
    icon: '🎨',
    description: 'تکنیک‌های ترکیب رنگ و اجرای نقاشی با آبرنگ را تمرین کن.',
    lessons: ['شناخت رنگ‌ها', 'کنترل آب و رنگ', 'ترکیب رنگ‌ها', 'اجرای یک اثر کامل'],
  },
  {
    id: 4,
    title: 'شمع‌سازی مقدماتی',
    category: 'شمع‌سازی',
    level: 'مبتدی',
    duration: '۴ جلسه',
    icon: '🕯️',
    description: 'ساخت شمع‌های ساده با رنگ و رایحه دلخواه.',
    lessons: ['آشنایی با مواد اولیه', 'آماده‌سازی فتیله', 'ذوب و ترکیب مواد', 'قالب‌گیری شمع'],
  },
  {
    id: 5,
    title: 'بافت کیف با قلاب',
    category: 'بافتنی',
    level: 'متوسط',
    duration: '۷ جلسه',
    icon: '👜',
    description: 'یک کیف کاربردی و زیبا را با تکنیک‌های قلاب‌بافی بساز.',
    lessons: ['انتخاب نخ و قلاب', 'بافت بدنه کیف', 'ساخت دسته‌ها', 'اتصال و تکمیل کیف'],
  },
]

const categories = ['همه دسته‌ها', 'بافتنی', 'سفال', 'نقاشی', 'شمع‌سازی']
const levels = ['همه سطوح', 'مبتدی', 'متوسط']

function Learning() {
  const [category, setCategory] = useState('همه دسته‌ها')
  const [level, setLevel] = useState('همه سطوح')
  const [search, setSearch] = useState('')
  const [sortOrder, setSortOrder] = useState('default')
  const [selectedCourse, setSelectedCourse] = useState(null)

  const filteredCourses = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    const results = courses.filter((course) => {
      const categoryMatch =
        category === 'همه دسته‌ها' || course.category === category

      const levelMatch =
        level === 'همه سطوح' || course.level === level

      const searchMatch =
        !normalizedSearch ||
        `${course.title} ${course.description} ${course.category}`
          .toLowerCase()
          .includes(normalizedSearch)

      return categoryMatch && levelMatch && searchMatch
    })

    if (sortOrder === 'az') {
      return [...results].sort((a, b) =>
        a.title.localeCompare(b.title, 'fa')
      )
    }

    if (sortOrder === 'short') {
      return [...results].sort((a, b) =>
        a.lessons.length - b.lessons.length
      )
    }

    return results
  }, [category, level, search, sortOrder])

  const resetFilters = () => {
    setCategory('همه دسته‌ها')
    setLevel('همه سطوح')
    setSearch('')
    setSortOrder('default')
    setSelectedCourse(null)
  }

  return (
    <main className="learning-page" dir="rtl">
      <section className="learning-heading">
        <span className="eyebrow">آموزش در کاجو</span>
        <h1>از اولین قدم تا خلق یک اثر دوست‌داشتنی</h1>
        <p>
          مهارت تازه‌ای انتخاب کن، قدم‌به‌قدم یاد بگیر و ایده‌هایت را به واقعیت تبدیل کن.
        </p>
      </section>

      <section className="learning-intro">
        <div>
          <span className="eyebrow">مسیر خودت را انتخاب کن</span>
          <h2>یادگیری با سرعت و علاقه خودت</h2>
          <p>آموزش‌ها را بر اساس موضوع و سطح مهارت مرتب کن.</p>
        </div>
        <Link to="/discover" className="learning-discover-link">
          کشف سرگرمی‌ها
        </Link>
      </section>

      <section className="learning-search">
        <input
          type="search"
          placeholder="نام دوره یا مهارت موردنظرت را جست‌وجو کن..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="جست‌وجوی دوره آموزشی"
        />
        {search && (
          <button type="button" onClick={() => setSearch('')}>
            پاک کردن
          </button>
        )}
      </section>

      <section className="learning-filters">
        <label>
          دسته‌بندی
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          سطح مهارت
          <select value={level} onChange={(event) => setLevel(event.target.value)}>
            {levels.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          مرتب‌سازی
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="default">پیش‌فرض</option>
            <option value="az">بر اساس نام</option>
            <option value="short">دوره‌های کوتاه‌تر</option>
          </select>
        </label>
      </section>

      <section className="learning-results">
        <p><strong>{filteredCourses.length}</strong> دوره آموزشی پیدا شد.</p>
        {(search || category !== 'همه دسته‌ها' || level !== 'همه سطوح' || sortOrder !== 'default') && (
          <button type="button" onClick={resetFilters}>
            حذف فیلترها
          </button>
        )}
      </section>

      <section className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <article className="course-card" key={course.id}>
              <div className="course-art">
                <span>{course.icon}</span>
              </div>

              <div className="course-content">
                <div className="course-meta">
                  <span>{course.category}</span>
                  <span>{course.level}</span>
                </div>

                <h3>{course.title}</h3>
                <p>{course.description}</p>

                <div className="course-bottom">
                  <span>{course.duration}</span>
                  <button
                    type="button"
                    className="course-details-button"
                    onClick={() =>
                      setSelectedCourse(
                        selectedCourse === course.id ? null : course.id
                      )
                    }
                  >
                    {selectedCourse === course.id ? 'بستن جزئیات' : 'جزئیات دوره'}
                  </button>
                  <Link
                    to={`/learning/${course.id}`}
                    className="course-button"
                  >
                    شروع یادگیری
                  </Link>
                </div>

                {selectedCourse === course.id && (
                  <div className="course-details">
                    <h4>مراحل این مسیر آموزشی</h4>
                    <ol>
                      {course.lessons.map((lesson, index) => (
                        <li key={index}>{lesson}</li>
                      ))}
                    </ol>
                    <p className="course-note">
                      محتوای درس‌ها در مراحل بعدی به آموزش‌های واقعی متصل می‌شود.
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))
        ) : (
          <p className="empty-products">دوره‌ای با این مشخصات پیدا نشد. فیلترها را تغییر بده.</p>
        )}
      </section>
    </main>
  )
}

export default Learning
