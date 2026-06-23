import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import type { Announcement } from '../types'
import './AnnouncementCard.css'

type AnnouncementCardProps = {
  announcement: Announcement
  feedSearch: string
}

export function AnnouncementCard({
  announcement,
  feedSearch,
}: AnnouncementCardProps) {
  const { isBookmarked, toggleBookmark } = useApp()
  const isSaved = isBookmarked(announcement.id)

  return (
    <article className="feed-card">
      <div className="card-inner">
        <div className="meta-container">
          <span className={`pill-category pill-category-${announcement.category}`}>
            {announcement.category}
          </span>
          {announcement.isUrgent ? (
            <span className="pill-urgent">Urgent</span>
          ) : null}
        </div>
        <h2>
          <Link
            state={{ feedSearch }}
            to={`/announcements/${announcement.id}`}
          >
            {announcement.title}
          </Link>
        </h2>
      </div>

      <button
        aria-label={
          isSaved
            ? `Remove bookmark for ${announcement.title}`
            : `Bookmark ${announcement.title}`
        }
        className={isSaved ? 'btn-bookmark is-saved' : 'btn-bookmark'}
        onClick={() => toggleBookmark(announcement)}
        type="button"
      >
        {isSaved ? 'Saved' : 'Save'}
      </button>
    </article>
  )
}
