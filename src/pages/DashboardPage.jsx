import { useState } from 'react'
import { Edit2, Trash2, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAppContext } from '../context/AppContext'
import ItemCard from '../components/ItemCard'
import LoadingSpinner from '../components/LoadingSpinner'
import './DashboardPage.css'

export default function DashboardPage() {
    const { items, user, loading, deleteItem } = useAppContext()
    const [editingId, setEditingId] = useState(null)

    const userItems = items.filter((item) => item.user?._id === user?.id)

    const handleDelete = async (itemId) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return

        try {
            await deleteItem(itemId)
        } catch (err) {
            toast.error('Failed to delete item')
        }
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            <div className="dashboard-header">
                <div>
                    <h1>My Dashboard</h1>
                    <p>Welcome back, {user?.name}!</p>
                </div>
                <Link to="/add" className="add-item-btn">
                    <Plus size={20} />
                    New Item
                </Link>
            </div>

            <div className="dashboard-content">
                <div className="dashboard-card">
                    <h2>My Profile</h2>
                    <div className="profile-info">
                        <div className="profile-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
                        <div className="profile-details">
                            <p><strong>Name:</strong> {user?.name}</p>
                            <p><strong>Email:</strong> {user?.email}</p>
                            <p><strong>Member Since:</strong> {new Date().toLocaleDateString()}</p>
                        </div>
                    </div>
                </div>

                <div className="dashboard-card">
                    <h2>Statistics</h2>
                    <div className="stats-grid">
                        <div className="stat-item">
                            <span className="stat-number">{userItems.length}</span>
                            <span className="stat-label">Items Posted</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{userItems.filter((i) => i.itemType === 'Lost').length}</span>
                            <span className="stat-label">Lost Items</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{userItems.filter((i) => i.itemType === 'Found').length}</span>
                            <span className="stat-label">Found Items</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="dashboard-section">
                <h2>My Items</h2>
                {loading ? (
                    <LoadingSpinner />
                ) : userItems.length === 0 ? (
                    <div className="empty-section">
                        <p>You haven't posted any items yet.</p>
                        <Link to="/add" className="primary-btn">
                            Post Your First Item
                        </Link>
                    </div>
                ) : (
                    <div className="items-grid">
                        {userItems.map((item) => (
                            <div key={item._id} className="item-wrapper">
                                <ItemCard
                                    item={item}
                                    onEdit={() => setEditingId(item._id)}
                                    onDelete={() => handleDelete(item._id)}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
