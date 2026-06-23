import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="section-layout">
      <div className="status-banner error" role="alert">
        <p>That page does not exist.</p>
        <Link to="/announcements">Return to announcements</Link>
      </div>
    </section>
  )
}
