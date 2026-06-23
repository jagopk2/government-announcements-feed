import { useLocation } from 'react-router-dom'
import { AnnouncementCard } from './AnnouncementCard'
import type { Announcement } from '../types'
import './AnnouncementList.css'

type AnnouncementListProps = {
  announcements: Announcement[]
  emptyMessage: string
}

export function AnnouncementList({
  announcements,
  emptyMessage,
}: AnnouncementListProps) {
  const location = useLocation()

  if (announcements.length === 0) {
    return <p className="status-empty">{emptyMessage}</p>
  }

  return (
    <ul className="feed-container">
      {announcements.map((announcement) => (
        <li key={announcement.id}>
          <AnnouncementCard
            announcement={announcement}
            feedSearch={location.search}
          />
        </li>
      ))}
    </ul>
  )
}
