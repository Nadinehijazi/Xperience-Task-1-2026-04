import './App.css'
import { HostEventPage } from './pages/HostEventPage'
import { InvitationRsvpPage } from './pages/InvitationRsvpPage'

function App() {
  const pathname = window.location.pathname

  if (pathname === '/') {
    return <HostEventPage />
  }

  if (pathname.startsWith('/invitations/')) {
    const token = decodeURIComponent(pathname.slice('/invitations/'.length)).split('/')[0]

    if (token) {
      return <InvitationRsvpPage inviteToken={token} />
    }
  }

  return (
    <main className="app-shell">
      <section className="panel">
        <h1>Page Not Found</h1>
        <p>The requested page does not exist.</p>
        <a className="button-link" href="/">
          Go to Host Page
        </a>
      </section>
    </main>
  )
}

export default App
