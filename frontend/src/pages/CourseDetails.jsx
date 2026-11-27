
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const courseData = {
  1: {
    title: 'آموزش قلاب‌بافی از صفر',
    icon: '🧶',
    lessons: [
      { title: 'آشنایی با ابزار و نخ', description: 'با انواع نخ، قلاب و ابزارهای ضروری قلاب‌بافی آشنا شو.' },
      { title: 'یادگیری زنجیره و حلقه', description: 'ساخت حلقه اولیه و زنجیره‌های پایه را تمرین کن.' },
      { title: 'بافت پایه و ساده', description: 'با اصول بافت پایه و اجرای آن آشنا شو.' },
      { title: 'ساخت اولین اثر', description: 'آموخته‌هایت را برای ساخت یک اثر ساده به کار بگیر.' },
    ],
  },
  2: {
    title: 'مقدمات سفالگری',
    icon: '🏺',
    lessons: [
      { title: 'آشنایی با گل و ابزار', description: 'مواد اولیه و ابزارهای سفالگری را بشناس.' },
      { title: 'آماده‌سازی گل', description: 'گل را برای شکل‌دهی آماده کن.' },
      { title: 'شکل‌دهی دستی', description: 'روش‌های اولیه شکل دادن به گل را یاد بگیر.' },
      { title: 'ساخت یک ظرف ساده', description: 'یک ظرف ساده با دست بساز.' },
    ],
  },
  3: {
    title: 'نقاشی آبرنگ',
    icon: '🎨',
    lessons: [
      { title: 'شناخت رنگ‌ها', description: 'با رنگ‌های اصلی و چرخه رنگ آشنا شو.' },
      { title: 'کنترل آب و رنگ', description: 'میزان آب و رنگ را در نقاشی کنترل کن.' },
      { title: 'ترکیب رنگ‌ها', description: 'ترکیب‌های رنگی تازه بساز.' },
      { title: 'اجرای یک اثر کامل', description: 'یک نقاشی آبرنگ کامل خلق کن.' },
    ],
  },
  4: {
    title: 'شمع‌سازی مقدماتی',
    icon: '🕯️',
    lessons: [
      { title: 'آشنایی با مواد اولیه', description: 'مواد و ابزار لازم برای شمع‌سازی را بشناس.' },
      { title: 'آماده‌سازی فتیله', description: 'فتیله مناسب را انتخاب و آماده کن.' },
      { title: 'ذوب و ترکیب مواد', description: 'مواد اولیه را با رعایت نکات ایمنی آماده کن.' },
      { title: 'قالب‌گیری شمع', description: 'شمع خودت را قالب‌گیری کن.' },
    ],
  },
  5: {
    title: 'بافت کیف با قلاب',
    icon: '👜',
    lessons: [
      { title: 'انتخاب نخ و قلاب', description: 'مواد مناسب برای بافت کیف را انتخاب کن.' },
      { title: 'بافت بدنه کیف', description: 'بافت بدنه را مرحله‌به‌مرحله انجام بده.' },
      { title: 'ساخت دسته‌ها', description: 'دسته‌های کیف را آماده کن.' },
      { title: 'اتصال و تکمیل کیف', description: 'قطعات را متصل و کیف را تکمیل کن.' },
    ],
  },
}

function CourseDetails() {
  const { id } = useParams()
  const course = courseData[id]

  const storageKey = `kajo-course-${id}`

  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '[]')
    } catch {
      return []
    }
  })

  const [activeLesson, setActiveLesson] = useState(0)

  if (!course) {
    return (
      <main className="course-details-page" dir="rtl">
        <h1>دوره موردنظر پیدا نشد.</h1>
        <Link to="/learning">بازگشت به یادگیری</Link>
      </main>
    )
  }

  function toggleCompleted(index) {
    const updated = completed.includes(index)
      ? completed.filter((item) => item !== index)
      : [...completed, index]

    setCompleted(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
  }

  const progress = Math.round(
    (completed.length / course.lessons.length) * 100
  )

  const lesson = course.lessons[activeLesson]

  return (
    <main className="course-details-page" dir="rtl">
      <Link to="/learning" className="back-to-learning">
        ← بازگشت به دوره‌ها
      </Link>

      <section className="course-details-heading">
        <span>{course.icon}</span>
        <div>
          <span className="eyebrow">مسیر یادگیری کاجو</span>
          <h1>{course.title}</h1>
          <p>قدم‌به‌قدم یاد بگیر و پیشرفت خودت را دنبال کن.</p>
        </div>
      </section>

      <section className="course-progress">
        <div className="progress-heading">
          <strong>پیشرفت دوره</strong>
          <strong>{progress}٪</strong>
        </div>
        <div className="progress-track">
          <div style={{ width: `${progress}%` }} />
        </div>
        <p>{completed.length} درس از {course.lessons.length} درس تکمیل شده است.</p>
      </section>

      <section className="lesson-layout">
        <aside className="lesson-sidebar">
          <h2>فهرست درس‌ها</h2>
          {course.lessons.map((item, index) => (
            <button
              key={index}
              className={activeLesson === index ? 'lesson-item active' : 'lesson-item'}
              onClick={() => setActiveLesson(index)}
            >
              <span>{completed.includes(index) ? '✓' : index + 1}</span>
              {item.title}
            </button>
          ))}
        </aside>

        <article className="lesson-content">
          <div className="lesson-video-placeholder">
            <span>{course.icon}</span>
            <p>فضای نمایش آموزش ویدئویی</p>
            <small>ویدئوی این درس در مرحله اتصال محتوای آموزشی اضافه خواهد شد.</small>
          </div>

          <span className="eyebrow">درس {activeLesson + 1}</span>
          <h2>{lesson.title}</h2>
          <p>{lesson.description}</p>

          <button
            className="complete-lesson-button"
            onClick={() => toggleCompleted(activeLesson)}
          >
            {completed.includes(activeLesson)
              ? 'لغو تکمیل این درس'
              : 'علامت‌گذاری به‌عنوان درس تکمیل‌شده'}
          </button>

          <div className="lesson-navigation">
            <button
              disabled={activeLesson === 0}
              onClick={() => setActiveLesson((value) => value - 1)}
            >
              درس قبلی
            </button>
            <button
              disabled={activeLesson === course.lessons.length - 1}
              onClick={() => setActiveLesson((value) => value + 1)}
            >
              درس بعدی
            </button>
          </div>
        </article>
      </section>
    </main>
  )
}

export default CourseDetails
