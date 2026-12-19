import { useState } from 'react'
import { Heart, Trash2, MapPin, Phone, User, Clock, MessageCircle, Edit } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import ContactModal from './ContactModal'
import './ItemCard.css'

export default function ItemCard({ item, onEdit, onDelete }) {
    const { user, toggleFavorite, favorites, deleteItem } = useAppContext()
    const [showContact, setShowContact] = useState(false)
    const isFavorited = favorites?.some((fav) => fav._id === item._id) || false
    const isOwner = user?.id === item.user?._id

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        })
    }

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            if (onDelete) {
                onDelete()
            } else if (deleteItem) {
                deleteItem(item._id)
            }
        }
    }

    const handleEdit = () => {
        if (onEdit) {
            onEdit()
        }
    }

    return (
        <article className="item-card">
            <div className="item-image-container">
                <img
                    src={item.imageUrl || 'https://via.placeholder.com/300?text=No+Image'}
                    alt={item.title}
                    className="item-image"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300?text=No+Image'
                    }}
                />
                <span className={`item-badge ${item.itemType?.toLowerCase() || 'lost'}`}>
                    {item.itemType || 'Lost'}
                </span>
                <button
                    className={`favorite-btn ${isFavorited ? 'favorited' : ''}`}
                    onClick={() => toggleFavorite(item._id)}
                    title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
                    type="button"
                >
                    <Heart size={20} fill={isFavorited ? 'currentColor' : 'none'} />
                </button>
            </div>

            <div className="item-content">
                <div className="item-header">
                    <h3 className="item-title">{item.title}</h3>
                </div>

                <p className="item-description">{item.description}</p>

                <div className="item-details">
                    <div className="detail">
                        <MapPin size={16} />
                        <span>{item.location}</span>
                    </div>
                    <div className="detail">
                        <Phone size={16} />
                        <span>{item.userContact}</span>
                    </div>
                    <div className="detail">
                        <User size={16} />
                        <span>{item.user?.name || 'Unknown'}</span>
                    </div>
                    <div className="detail">
                        <Clock size={16} />
                        <span>{formatDate(item.createdAt)}</span>
                    </div>
                </div>

                <div className="item-actions">
                    {isOwner ? (
                        <>
                            <button
                                className="action-btn edit-btn"
                                onClick={handleEdit}
                                title="Edit this item"
                                type="button"
                            >
                                <Edit size={16} />
                                Edit
                            </button>
                            <button
                                className="action-btn delete-btn"
                                onClick={handleDelete}
                                title="Delete this item"
                                type="button"
                            >
                                <Trash2 size={16} />
                                Delete
                            </button>
                        </>
                    ) : (
                        <button
                            className="action-btn contact-btn"
                            onClick={() => setShowContact(true)}
                            title="Contact the owner"
                            type="button"
                        >
                            <MessageCircle size={16} />
                            Contact Owner
                        </button>
                    )}
                </div>
            </div>

            <ContactModal
                isOpen={showContact}
                onClose={() => setShowContact(false)}
                item={item}
            />
        </article>
    )
}
