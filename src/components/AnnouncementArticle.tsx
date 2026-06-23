import { useApp } from '../context/AppContext'
import type { Announcement } from '../types'
import './AnnouncementArticle.css'

type AnnouncementArticleProps = {
  announcement: Announcement
}

export function AnnouncementArticle({ announcement }: AnnouncementArticleProps) {
  const { isBookmarked, toggleBookmark } = useApp()
  const isSaved = isBookmarked(announcement.id)

  return (
    <article className="card-detail">
      <div className="meta-container">
        <span className={`pill-category pill-category-${announcement.category}`}>
          {announcement.category}
        </span>
        {announcement.isUrgent ? <span className="pill-urgent">Urgent</span> : null}
      </div>

      <h1>{announcement.title}</h1>

      <dl className="dl-grid">
        <div>
          <dt>ID</dt>
          <dd>{announcement.id}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{announcement.category}</dd>
        </div>
        <div>
          <dt>Urgent</dt>
          <dd>{announcement.isUrgent ? 'Yes' : 'No'}</dd>
        </div>
      </dl>

      <p className="paragraph-copy">{announcement.body}</p>

      <button
        className={isSaved ? 'btn-action is-saved' : 'btn-action'}
        onClick={() => toggleBookmark(announcement)}
        type="button"
      >
        {isSaved ? 'Remove bookmark' : 'Bookmark announcement'}
      </button>
    </article>
  )
}
