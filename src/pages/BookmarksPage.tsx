import { AnnouncementList } from '../components/AnnouncementList'
import { useApp } from '../context/AppContext'

export function BookmarksPage() {
  const { bookmarks } = useApp()

  return (
    <section className="section-layout">
      <div className="header-group">
        <div>
          <p className="subtitle-tag">Saved notices</p>
          <h1>Bookmarks</h1>
        </div>
        <p className="description-paragraph">
          Your saved announcements are stored in this browser.
        </p>
      </div>

      <AnnouncementList
        announcements={bookmarks}
        emptyMessage="No bookmarks yet. Save announcements from the feed or detail page."
      />
    </section>
  )
}
