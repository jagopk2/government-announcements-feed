import { render, screen } from '@testing-library/react'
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
  {
    id: 4,
    title: 'clinic hours extended',
    body: 'The east clinic will stay open later.',
  },
  {
    id: 7,
    title: 'bridge repair alert',
    body: 'The north bridge is closed for emergency repairs.',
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

describe('Announcements page', () => {
  it('loads the feed and combines search with the category filter', async () => {
    const user = userEvent.setup()
    mockFetchOnce(posts)

    renderAt('/announcements')

    expect(screen.getByRole('status')).toHaveTextContent(
      'Loading announcements...',
    )
    expect(await screen.findByText('Bus Route Changes')).toBeInTheDocument()

    await user.type(screen.getByLabelText(/search by title/i), 'closure')
    await user.click(screen.getByRole('button', { name: 'Education' }))

    expect(
      screen.getByText('No announcements match those filters.'),
    ).toBeInTheDocument()
    expect(screen.queryByText('Bridge Repair Alert')).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText(/search by title/i))
    await user.type(screen.getByLabelText(/search by title/i), 'registration')

    expect(screen.getByText('School Registration Opens')).toBeInTheDocument()
    expect(screen.queryByText('Bus Route Changes')).not.toBeInTheDocument()
  })

  it('shows an error state and retries the feed request', async () => {
    const user = userEvent.setup()
    jest.mocked(fetch).mockRejectedValueOnce(new Error('network down'))
    mockFetchOnce(posts)

    renderAt('/announcements')

    expect(
      await screen.findByText(
        'Announcements could not be loaded. Please try again.',
      ),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Retry' }))

    expect(await screen.findByText('Clinic Hours Extended')).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledTimes(2)
  })
})
