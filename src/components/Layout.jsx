import { Link } from 'react-router-dom'
import './Layout.css'

export default function Layout({ children, user, onLogout }) {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Lost & Found</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/add">Add Item</Link>
          <Link to="/auth">Auth</Link>
          {user && <button onClick={onLogout}>Logout</button>}
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}
