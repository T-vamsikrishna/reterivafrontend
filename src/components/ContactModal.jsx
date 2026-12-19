import { useState } from 'react'
import { X, Send } from 'lucide-react'
import toast from 'react-hot-toast'
import './ContactModal.css'

export default function ContactModal({ isOpen, onClose, item }) {
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSend = async (e) => {
        e.preventDefault()
        if (!message.trim()) {
            toast.error('Message cannot be empty')
            return
        }

        setLoading(true)
        try {
            // Simulate sending message - in a real app, this would hit an API endpoint
            await new Promise(resolve => setTimeout(resolve, 1000))
            toast.success(`Message sent to ${item.user?.name}!`)
            setMessage('')
            onClose()
        } catch (err) {
            toast.error('Failed to send message')
        } finally {
            setLoading(false)
        }
    }

    if (!isOpen || !item) return null

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Contact {item.user?.name}</h2>
                    <button
                        className="close-btn"
                        onClick={onClose}
                        type="button"
                        title="Close"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="modal-body">
                    <div className="item-summary">
                        <img
                            src={item.imageUrl || 'https://via.placeholder.com/100'}
                            alt={item.title}
                            loading="lazy"
                        />
                        <div className="summary-text">
                            <h3>{item.title}</h3>
                            <p className="item-type">{item.itemType}</p>
                            <p className="item-location">{item.location}</p>
                        </div>
                    </div>

                    <form onSubmit={handleSend} className="contact-form">
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Let the owner know about this item..."
                                rows="5"
                                disabled={loading}
                                className="message-textarea"
                            />
                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={onClose}
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn-primary"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner"></span>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send size={18} />
                                        Send Message
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
