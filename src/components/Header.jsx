import { Link, useNavigate } from 'react-router-dom'
import { Home, Plus, Heart, LogOut, LogIn, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import './Header.css'

export default function Header() {
    const { user, logout } = useAppContext()
    const navigate = useNavigate()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const handleLogout = () => {
        logout()
        navigate('/')
        setMobileMenuOpen(false)
    }

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    <div className="logo-icon">🔍</div>
                    <div>
                        <h1>Retrievia</h1>
                        <p>Lost & Found</p>
                    </div>
                </Link>

                <nav className={`nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                    <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                        <Home size={20} />
                        <span>Home</span>
                    </Link>
                    {user ? (
                        <>
                            <Link to="/add" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                <Plus size={20} />
                                <span>Add Item</span>
                            </Link>
                            <Link to="/favorites" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                <Heart size={20} />
                                <span>Favorites</span>
                            </Link>
                            <Link to="/dashboard" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                <span className="user-avatar">{user.name?.charAt(0).toUpperCase()}</span>
                                <span>Dashboard</span>
                            </Link>
                            <button className="nav-link logout-btn" onClick={handleLogout}>
                                <LogOut size={20} />
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <Link to="/auth" className="nav-link auth-link" onClick={() => setMobileMenuOpen(false)}>
                            <LogIn size={20} />
                            <span>Sign In</span>
                        </Link>
                    )}
                </nav>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </header>
    )
}
