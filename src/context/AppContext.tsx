/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react'
import { fetchAnnouncementsList } from '../utils/api'
import type { Announcement, FetchStatus } from '../types'

const STORAGE_KEY = 'government-announcement-bookmarks'

type AppContextValue = {
  announcements: Announcement[]
  status: FetchStatus
  error: string | null
  loadAnnouncements: () => Promise<void>
  getAnnouncement: (id: number) => Announcement | undefined
  hasLoadedAll: boolean

  bookmarks: Announcement[]
  bookmarkCount: number
  isBookmarked: (id: number) => boolean
  toggleBookmark: (announcement: Announcement) => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

function readBookmarks(): Announcement[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch (err) {
    console.error('AppContext - Unable to read bookmarks:', err)
    return []
  }
}

export function AppProvider({ children }: PropsWithChildren) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [status, setStatus] = useState<FetchStatus>('idle')
  const [error, setError] = useState<string | null>(null)

  const [bookmarks, setBookmarks] = useState<Announcement[]>(readBookmarks)

  const loadAnnouncements = async () => {
    setStatus('loading')
    setError(null)
    try {
      const data = await fetchAnnouncementsList()
      setAnnouncements(data)
      setStatus('success')
    } catch (err) {
      console.error('AppContext - Fetch failed:', err)
      setStatus('error')
      setError('Announcements could not be loaded. Please try again.')
    }
  }

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks))
  }, [bookmarks])

  const toggleBookmark = (announcement: Announcement) => {
    setBookmarks((current) => {
      const exists = current.some((a) => a.id === announcement.id)
      if (exists) return current.filter((a) => a.id !== announcement.id)

      return [...current, announcement].sort((a, b) => a.id - b.id)
    })
  }

  const value: AppContextValue = {
    announcements,
    status,
    error,
    loadAnnouncements,
    getAnnouncement: (id) => announcements.find((a) => a.id === id),
    hasLoadedAll: status === 'success',
    bookmarks,
    bookmarkCount: bookmarks.length,
    isBookmarked: (id) => bookmarks.some((a) => a.id === id),
    toggleBookmark,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
