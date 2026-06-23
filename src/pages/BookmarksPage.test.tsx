import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../App'
import type { Post } from '../types'

const posts: Post[] = [
  {
    id: 1,
    title: 'bus route changes',
    body: 'New weekday schedule starts today.',
  },
  {
    id: 2,
    title: 'school registration opens',
    body: 'Families may register online.',
  },
]

function mockFetchOnce(data: unknown, ok = true) {
  jest.mocked(fetch).mockResolvedValueOnce({
    ok,
    status: ok ? 200 : 500,
    json: async () => data,
  } as Response)
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  localStorage.clear()
  global.fetch = jest.fn()
  jest.spyOn(console, 'error').mockImplementation(() => undefined)
})

afterEach(() => {
  jest.resetAllMocks()
})

describe('Bookmarks page', () => {
  it('keeps bookmark state in localStorage and shows saved announcements', async () => {
    const user = userEvent.setup()
    mockFetchOnce(posts)

    renderAt('/announcements')

    const announcement = await screen.findByText('Bus Route Changes')
    const card = announcement.closest('article')
    expect(card).not.toBeNull()

    await user.click(
      within(card as HTMLElement).getByRole('button', {
        name: /bookmark bus route changes/i,
      }),
    )

    expect(
      screen.getByRole('link', { name: /bookmarks 1/i }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('government-announcement-bookmarks')).toContain(
      'Bus Route Changes',
    )

    await user.click(screen.getByRole('link', { name: /bookmarks/i }))

    expect(
      screen.getByRole('heading', { name: 'Bookmarks' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Bus Route Changes')).toBeInTheDocument()
    expect(
      screen.queryByText('School Registration Opens'),
    ).not.toBeInTheDocument()
  })
})
