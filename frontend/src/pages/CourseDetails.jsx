
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { courses } from '../data/courses'

function CourseDetails() {
  const { id } = useParams()
  const course = courses.find((item) => item.id === Number(id))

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

        <p>
          {completed.length} درس از {course.lessons.length} درس تکمیل شده است.
        </p>
      </section>

      <section className="lesson-layout">
        <aside className="lesson-sidebar">
          <h2>فهرست درس‌ها</h2>

          {course.lessons.map((item, index) => (
            <button
              key={index}
              className={
                activeLesson === index ? 'lesson-item active' : 'lesson-item'
              }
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
            <p>آموزش {lesson.title}</p>
            <small>
              محتوای آموزشی این درس را در ادامه مطالعه کن.
            </small>
          </div>

          <span className="eyebrow">درس {activeLesson + 1}</span>
          <h2>{lesson.title}</h2>
          <p>{lesson.description}</p>

          {lesson.content && (
            <section className="lesson-section">
              <h3>محتوای آموزشی</h3>
              <p>{lesson.content}</p>
            </section>
          )}

          {lesson.materials && (
            <section className="lesson-section">
              <h3>ابزار و مواد موردنیاز</h3>
              <ul>
                {lesson.materials.map((material, index) => (
                  <li key={index}>{material}</li>
                ))}
              </ul>
            </section>
          )}

          {lesson.practice && (
            <section className="lesson-section">
              <h3>تمرین عملی</h3>
              <p>{lesson.practice}</p>
            </section>
          )}

          {lesson.tips && (
            <section className="lesson-section">
              <h3>نکات مهم</h3>
              <ul>
                {lesson.tips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </section>
          )}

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
