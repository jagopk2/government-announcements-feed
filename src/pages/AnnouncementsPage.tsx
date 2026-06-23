import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnnouncementList } from '../components/AnnouncementList'
import { ErrorState, LoadingState } from '../components/States'
import { useApp } from '../context/AppContext'
import { categoryFilters, filterAnnouncements } from '../utils/api'
import type { CategoryFilter } from '../types'
import './AnnouncementsPage.css'

export function AnnouncementsPage() {
  const {
    announcements,
    status,
    error,
    loadAnnouncements,
    hasLoadedAll,
  } = useApp()

  const [searchParams, setSearchParams] = useSearchParams()
  const searchTerm = searchParams.get('q') ?? ''
  const rawCategory = searchParams.get('category') ?? 'All'
  const category = categoryFilters.includes(rawCategory as CategoryFilter)
    ? (rawCategory as CategoryFilter)
    : 'All'

  const filteredAnnouncements = filterAnnouncements(
    announcements,
    searchTerm,
    category,
  )

  const updateFilters = (nextValues: {
    searchTerm?: string
    category?: CategoryFilter
  }) => {
    const nextSearchTerm = nextValues.searchTerm ?? searchTerm
    const nextCategory = nextValues.category ?? category
    const nextParams = new URLSearchParams()

    if (nextSearchTerm.trim()) {
      nextParams.set('q', nextSearchTerm)
    }

    if (nextCategory !== 'All') {
      nextParams.set('category', nextCategory)
    }

    setSearchParams(nextParams, { replace: true })
  }

  useEffect(() => {
    if (!hasLoadedAll && status !== 'loading') {
      void loadAnnouncements()
    }
  }, [hasLoadedAll, loadAnnouncements, status])

  return (
    <section className="section-layout">
      <div className="header-group">
        <div>
          <p className="subtitle-tag">Government notices</p>
          <h1>Announcements</h1>
        </div>
        <p className="description-paragraph">
          Browse current public updates, narrow them by department, and keep
          important notices handy.
        </p>
      </div>

      <div className="filters-container" aria-label="Announcement filters">
        <label className="search-container">
          <span>Search by title</span>
          <input
            value={searchTerm}
            onChange={(event) =>
              updateFilters({ searchTerm: event.target.value })
            }
            placeholder="Road work, school, clinic..."
            type="search"
          />
        </label>

        <div className="tabs-container" role="group" aria-label="Category">
          {categoryFilters.map((filter) => (
            <button
              className={filter === category ? 'tab-button is-active' : 'tab-button'}
              key={filter}
              onClick={() => updateFilters({ category: filter })}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {status === 'loading' && announcements.length === 0 ? (
        <LoadingState />
      ) : null}

      {status === 'error' ? (
        <ErrorState message={error} onRetry={loadAnnouncements} />
      ) : null}

      {status !== 'error' && status !== 'loading' ? (
        <AnnouncementList
          announcements={filteredAnnouncements}
          emptyMessage="No announcements match those filters."
        />
      ) : null}
    </section>
  )
}
