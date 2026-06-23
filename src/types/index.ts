export type Category = 'Health' | 'Transport' | 'Education' | 'Infrastructure'

export type CategoryFilter = 'All' | Category

export type Post = {
  id: number
  title: string
  body: string
}

export type Announcement = {
  id: number
  title: string
  body: string
  category: Category
  isUrgent: boolean
}

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error'

export type FeedLinkState = {
  feedSearch?: string
}
