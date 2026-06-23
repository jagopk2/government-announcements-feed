import type { Announcement, Category, CategoryFilter, Post } from '../types'

const API_BASE = 'https://jsonplaceholder.typicode.com/posts'

export const categories: Category[] = [
  'Health',
  'Transport',
  'Education',
  'Infrastructure',
]

export const categoryFilters: CategoryFilter[] = ['All', ...categories]

export function titleCase(value: string) {
  return value
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function categoryForId(id: number): Category {
  const remainder = id % 4

  if (remainder === 0) return 'Health'
  if (remainder === 1) return 'Transport'
  if (remainder === 2) return 'Education'

  return 'Infrastructure'
}

export function mapPostToAnnouncement(post: Post): Announcement {
  return {
    id: post.id,
    title: titleCase(post.title),
    body: post.body,
    category: categoryForId(post.id),
    isUrgent: post.id % 7 === 0,
  }
}

export function filterAnnouncements(
  announcementsList: Announcement[],
  searchTerm: string,
  category: CategoryFilter,
) {
  const normalizedSearch = searchTerm.trim().toLowerCase()

  return announcementsList.filter((announcement) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      announcement.title.toLowerCase().includes(normalizedSearch)
    const matchesCategory =
      category === 'All' || announcement.category === category

    return matchesSearch && matchesCategory
  })
}

export async function fetchAnnouncementsList(): Promise<Announcement[]> {
  const response = await fetch(API_BASE)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const posts = (await response.json()) as Post[]
  return posts.map(mapPostToAnnouncement)
}

export async function fetchAnnouncementById(id: number): Promise<Announcement> {
  const response = await fetch(`${API_BASE}/${id}`)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const post = (await response.json()) as Post
  return mapPostToAnnouncement(post)
}
