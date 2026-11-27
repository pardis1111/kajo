
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { hobbies } from '../data/hobbies'

const hobbyDetails = {
  1: {
    tools: ['نخ بافتنی', 'قلاب مناسب', 'قیچی', 'سوزن بافت'],
    level: 'مبتدی تا متوسط',
    time: 'شروع با ۳۰ دقیقه تمرین',
    suitable: 'علاقه‌مندان به ساخت وسایل دست‌ساز و کارهای آرامش‌بخش',
    courseIds: [1, 5],
  },
  2: {
    tools: ['گل سفالگری', 'ابزار شکل‌دهی', 'تخته کار', 'اسفنج'],
    level: 'مبتدی',
    time: 'شروع با ۴۵ دقیقه تمرین',
    suitable: 'افرادی که به کار با دست و خلق اشیای کاربردی علاقه دارند',
    courseIds: [2],
  },
  3: {
    tools: ['دفتر طراحی', 'مداد', 'رنگ آبرنگ', 'قلم‌مو', 'پالت رنگ'],
    level: 'متوسط',
    time: 'شروع با ۳۰ دقیقه تمرین',
    suitable: 'علاقه‌مندان به هنر، رنگ و بیان خلاقانه',
    courseIds: [3],
  },
  4: {
    tools: ['موم شمع', 'فتیله', 'ظرف مناسب', 'رنگ و رایحه مخصوص شمع'],
    level: 'مبتدی',
    time: 'شروع با ۴۵ دقیقه تمرین',
    suitable: 'افرادی که به ساخت وسایل تزئینی و محصولات کاربردی علاقه دارند',
    courseIds: [4],
  },
}

const categories = [
  'همه سرگرمی‌ها',
  'بافتنی و قلاب‌بافی',
  'سفال و سرامیک',
  'نقاشی و تصویرسازی',
  'شمع‌سازی',
]

function Discover() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('همه سرگرمی‌ها')
  const [expandedHobby, setExpandedHobby] = useState(null)
  const [sortOrder, setSortOrder] = useState('default')

  const filteredHobbies = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    const results = hobbies.filter((hobby) => {
      const searchableText =
        `${hobby.title} ${hobby.description}`.toLowerCase()

      const matchesSearch =
        !normalizedSearch || searchableText.includes(normalizedSearch)

      const matchesCategory =
        category === 'همه سرگرمی‌ها' || hobby.title === category

      return matchesSearch && matchesCategory
    })

    if (sortOrder === 'az') {
      return [...results].sort((a, b) =>
        a.title.localeCompare(b.title, 'fa')
      )
    }

    return results
  }, [search, category, sortOrder])

  const resetFilters = () => {
    setSearch('')
    setCategory('همه سرگرمی‌ها')
    setSortOrder('default')
    setExpandedHobby(null)
  }

  return (
    <main className="discover-page" dir="rtl">
      <section className="discover-heading">
        <span className="eyebrow">دنیای سرگرمی‌های کاجو</span>
        <h1>علاقه‌ات را پیدا کن، دنیای تازه‌ای بساز.</h1>
        <p>
          فرقی نمی‌کند تازه‌کار باشی یا تجربه داشته باشی؛
          اینجا می‌توانی سرگرمی بعدی خودت را پیدا کنی.
        </p>
      </section>

      <section className="discover-search">
        <input
          type="search"
          placeholder="مثلاً بافتنی، نقاشی یا سفال..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="جست‌وجوی سرگرمی"
        />

        {search && (
          <button type="button" onClick={() => setSearch('')}>
            پاک کردن
          </button>
        )}
      </section>

      <section className="discover-filters">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={
              category === item
                ? 'discover-filter active'
                : 'discover-filter'
            }
            onClick={() => {
              setCategory(item)
              setExpandedHobby(null)
            }}
          >
            {item}
          </button>
        ))}
      </section>

      <section className="discover-toolbar">
        <p>
          <strong>{filteredHobbies.length}</strong>
          {' '}سرگرمی پیدا شد
        </p>

        <div className="discover-sort">
          <label htmlFor="hobby-sort">مرتب‌سازی:</label>
          <select
            id="hobby-sort"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="default">پیش‌فرض</option>
            <option value="az">بر اساس نام</option>
          </select>
        </div>

        {(search || category !== 'همه سرگرمی‌ها' || sortOrder !== 'default') && (
          <button
            type="button"
            className="discover-reset"
            onClick={resetFilters}
          >
            حذف فیلترها
          </button>
        )}
      </section>

      <section className="discover-grid">
        {filteredHobbies.length > 0 ? (
          filteredHobbies.map((hobby) => {
            const details = hobbyDetails[hobby.id]

            return (
              <article className="discover-card" key={hobby.id}>
                <div className={`discover-art ${hobby.color}`}>
                  <span>{hobby.icon}</span>
                </div>

                <div className="discover-card-content">
                  <h2>{hobby.title}</h2>
                  <p>{hobby.description}</p>

                  <div className="discover-card-actions">
                    <button
                      type="button"
                      className="discover-link"
                      onClick={() =>
                        setExpandedHobby(
                          expandedHobby === hobby.id ? null : hobby.id
                        )
                      }
                    >
                      {expandedHobby === hobby.id
                        ? 'بستن جزئیات'
                        : 'آشنایی بیشتر'}
                      <span>←</span>
                    </button>

                    <Link
                      to={
                        details.courseIds.length === 1
                          ? `/learning/${details.courseIds[0]}`
                          : '/learning'
                      }
                      className="discover-start"
                    >
                      {details.courseIds.length === 1
                        ? 'شروع یادگیری'
                        : 'مشاهده دوره‌ها'}
                    </Link>
                  </div>

                  {expandedHobby === hobby.id && (
                    <div className="hobby-details">
                      <div>
                        <h3>وسایل موردنیاز</h3>
                        <ul>
                          {details.tools.map((tool) => (
                            <li key={tool}>{tool}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3>سطح مهارت</h3>
                        <p>{details.level}</p>
                      </div>

                      <div>
                        <h3>زمان پیشنهادی شروع</h3>
                        <p>{details.time}</p>
                      </div>

                      <div>
                        <h3>مناسب برای</h3>
                        <p>{details.suitable}</p>
                      </div>

                      {details.courseIds.length > 1 && (
                        <div className="hobby-course-links">
                          <h3>دوره‌های مرتبط</h3>
                          {details.courseIds.map((courseId) => (
                            <Link
                              key={courseId}
                              to={`/learning/${courseId}`}
                            >
                              مشاهده دوره {courseId}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            )
          })
        ) : (
          <p className="empty-products">
            سرگرمی موردنظرت پیدا نشد. عبارت دیگری را جست‌وجو کن.
          </p>
        )}
      </section>
    </main>
  )
}

export default Discover
