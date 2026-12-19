import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import ItemCard from '../components/ItemCard'
import LoadingSpinner from '../components/LoadingSpinner'
import './FavoritesPage.css'

export default function FavoritesPage() {
    const { favorites, loading, deleteItem } = useAppContext()

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            <div className="favorites-header">
                <div className="header-content">
                    <Heart size={40} className="header-icon" />
                    <h1>Saved Items</h1>
                    <p>Your favorite Lost & Found items</p>
                </div>
            </div>

            {loading ? (
                <LoadingSpinner />
            ) : favorites.length === 0 ? (
                <div className="empty-favorites">
                    <Heart size={64} className="empty-icon" />
                    <h3>No Saved Items Yet</h3>
                    <p>Start saving items you're interested in</p>
                    <Link to="/" className="back-btn">
                        Browse Items
                    </Link>
                </div>
            ) : (
                <div className="favorites-section">
                    <p className="count-info">You have {favorites.length} saved item{favorites.length !== 1 ? 's' : ''}</p>
                    <div className="items-grid">
                        {favorites.map((item) => (
                            <ItemCard
                                key={item._id}
                                item={item}
                                onDelete={() => deleteItem(item._id)}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
