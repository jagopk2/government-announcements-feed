import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../App'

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

describe('Announcement detail', () => {
  it('uses the single-post endpoint for a direct detail URL', async () => {
    mockFetchOnce({
      id: 7,
      title: 'bridge repair alert',
      body: 'The north bridge is closed for emergency repairs.',
    })

    renderAt('/announcements/7')

    expect(await screen.findByRole('heading', { name: 'Bridge Repair Alert' }))
      .toBeInTheDocument()
    expect(screen.getAllByText('Infrastructure')).toHaveLength(2)
    expect(screen.getByText('Yes')).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledWith(
      'https://jsonplaceholder.typicode.com/posts/7',
    )
  })
})
