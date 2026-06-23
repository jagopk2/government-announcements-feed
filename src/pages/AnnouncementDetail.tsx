import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { AnnouncementArticle } from '../components/AnnouncementArticle'
import { ErrorState, LoadingState } from '../components/States'
import { useApp } from '../context/AppContext'
import { fetchAnnouncementById } from '../utils/api'
import type { Announcement, FeedLinkState } from '../types'
import './AnnouncementDetail.css'

export function AnnouncementDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { getAnnouncement, hasLoadedAll } = useApp()
  const numericId = Number(id)
  const hasValidId = Number.isInteger(numericId) && numericId > 0
  const cachedAnnouncement = hasValidId ? getAnnouncement(numericId) : undefined
  const [fetchedAnnouncement, setFetchedAnnouncement] = useState<Announcement | null>(null)
  const [fetchError, setFetchError] = useState<string | null>(null)

  const isStale = fetchedAnnouncement !== null && fetchedAnnouncement.id !== numericId
  const announcement = cachedAnnouncement ?? (isStale ? null : fetchedAnnouncement)
  const error = !hasValidId
    ? 'This announcement could not be found.'
    : hasLoadedAll && !announcement
      ? 'This announcement could not be found.'
      : isStale ? null : fetchError
  const isLoading = hasValidId && !announcement && !error

  useEffect(() => {
    if (!hasValidId || cachedAnnouncement || hasLoadedAll) {
      return
    }

    let active = true

    fetchAnnouncementById(numericId)
      .then((data) => {
        if (active) {
          setFetchedAnnouncement(data)
          setFetchError(null)
        }
      })
      .catch((err) => {
        if (active) {
          console.error('[AnnouncementDetail] Fetch failed:', err)
          setFetchError('This announcement could not be loaded.')
        }
      })

    return () => {
      active = false
    }
  }, [numericId, cachedAnnouncement, hasLoadedAll, hasValidId])

  const state = location.state as FeedLinkState | null
  const returnPath = `/announcements${state?.feedSearch ?? ''}`

  return (
    <section className="section-layout section-detail">
      <button
        className="btn-back"
        onClick={() => navigate(returnPath)}
        type="button"
      >
        Back to feed
      </button>

      {isLoading ? <LoadingState /> : null}

      {error ? (
        <ErrorState message={error} onRetry={() => navigate('/announcements')} />
      ) : null}

      {announcement ? <AnnouncementArticle announcement={announcement} /> : null}
    </section>
  )
}
