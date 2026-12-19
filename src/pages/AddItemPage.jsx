import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppContext } from '../context/AppContext'
import './AddItemPage.css'

export default function AddItemPage() {
  const navigate = useNavigate()
  const { addItem } = useAppContext()
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    itemType: 'Lost',
    userContact: ''
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    if (!form.title.trim()) newErrors.title = 'Title is required'
    if (!form.description.trim()) newErrors.description = 'Description is required'
    if (!form.location.trim()) newErrors.location = 'Location is required'
    if (!form.userContact.trim()) newErrors.userContact = 'Contact is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size must be less than 5MB')
        return
      }

      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    try {
      await addItem(form, imageFile)
      toast.success('Item posted successfully!')
      navigate('/')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="add-item-card">
        <div className="add-item-header">
          <h1>Post a New Item</h1>
          <p>Help reunite items with their owners</p>
        </div>

        <form onSubmit={submit} className="add-item-form">
          {/* Item Type Selection */}
          <div className="item-type-selector">
            <label>Is this a Lost or Found item?</label>
            <div className="type-buttons">
              <button
                type="button"
                className={`type-btn ${form.itemType === 'Lost' ? 'active lost' : ''}`}
                onClick={() => setForm((f) => ({ ...f, itemType: 'Lost' }))}
              >
                <span className="icon">❌</span>
                <span>Lost</span>
              </button>
              <button
                type="button"
                className={`type-btn ${form.itemType === 'Found' ? 'active found' : ''}`}
                onClick={() => setForm((f) => ({ ...f, itemType: 'Found' }))}
              >
                <span className="icon">✅</span>
                <span>Found</span>
              </button>
            </div>
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label>Upload Photo (Optional)</label>
            {imagePreview ? (
              <div className="image-preview-container">
                <img src={imagePreview} alt="Preview" className="image-preview" />
                <button
                  type="button"
                  className="remove-image-btn"
                  onClick={removeImage}
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <label className="image-upload-box">
                <Upload size={32} />
                <span>Click to upload or drag and drop</span>
                <small>PNG, JPG, JPEG up to 5MB</small>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            )}
          </div>

          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Item Title *</label>
            <input
              id="title"
              type="text"
              placeholder="e.g., Black iPhone 13, Blue Backpack"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              placeholder="Describe the item in detail. Include colors, brand, distinctive marks, etc."
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows="4"
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          {/* Location */}
          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              id="location"
              type="text"
              placeholder="Where was the item lost/found?"
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
            />
            {errors.location && <span className="field-error">{errors.location}</span>}
          </div>

          {/* Contact */}
          <div className="form-group">
            <label htmlFor="contact">Contact Information *</label>
            <input
              id="contact"
              type="text"
              placeholder="Phone number or email"
              value={form.userContact}
              onChange={(e) => setForm((f) => ({ ...f, userContact: e.target.value }))}
            />
            {errors.userContact && <span className="field-error">{errors.userContact}</span>}
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Posting...' : 'Post Item'}
          </button>
        </form>
      </div>
    </div>
  )
}
