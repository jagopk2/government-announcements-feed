import {
  categoryForId,
  filterAnnouncements,
  mapPostToAnnouncement,
  titleCase,
} from './api'
import type { Announcement } from '../types'

describe('announcement helpers', () => {
  it('formats titles without changing the rest of each word', () => {
    expect(titleCase('public school opening')).toBe('Public School Opening')
    expect(titleCase('already MIXED case')).toBe('Already MIXED Case')
  })

  it('derives the announcement fields from a post', () => {
    expect(
      mapPostToAnnouncement({
        id: 7,
        title: 'bridge inspection notice',
        body: 'Inspection starts Monday.',
      }),
    ).toEqual({
      id: 7,
      title: 'Bridge Inspection Notice',
      body: 'Inspection starts Monday.',
      category: 'Infrastructure',
      isUrgent: true,
    })
  })

  it('maps categories from the id remainder', () => {
    expect(categoryForId(4)).toBe('Health')
    expect(categoryForId(5)).toBe('Transport')
    expect(categoryForId(6)).toBe('Education')
    expect(categoryForId(7)).toBe('Infrastructure')
  })

  it('applies search and category filters together', () => {
    const announcements: Announcement[] = [
      {
        id: 1,
        title: 'Road Closure',
        body: 'Main street',
        category: 'Transport',
        isUrgent: false,
      },
      {
        id: 2,
        title: 'School Closure',
        body: 'Snow day',
        category: 'Education',
        isUrgent: false,
      },
      {
        id: 3,
        title: 'Bridge Closure',
        body: 'Repairs',
        category: 'Infrastructure',
        isUrgent: false,
      },
    ]

    expect(filterAnnouncements(announcements, 'closure', 'Education')).toEqual([
      announcements[1],
    ])
  })
})
