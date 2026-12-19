import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import * as api from '../api'
import toast from 'react-hot-toast'

const AppContext = createContext()

export function AppProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem('token') || '')
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'))
    const [items, setItems] = useState([])
    const [favorites, setFavorites] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const loadItems = useCallback(async () => {
        setLoading(true)
        try {
            const data = await api.fetchItems()
            setItems(data)
            setError('')
        } catch (err) {
            setError(err.message)
            toast.error('Failed to load items')
        } finally {
            setLoading(false)
        }
    }, [])

    const loadFavorites = useCallback(async () => {
        if (!token) return
        try {
            const data = await api.getFavorites()
            setFavorites(data)
        } catch (err) {
            console.error('Failed to load favorites:', err)
        }
    }, [token])

    useEffect(() => {
        loadItems()
        if (token) {
            loadFavorites()
        }
    }, [token, loadItems, loadFavorites])

    const saveSession = useCallback((payload) => {
        setToken(payload.token)
        setUser(payload.user)
        localStorage.setItem('token', payload.token)
        localStorage.setItem('user', JSON.stringify(payload.user))
        toast.success('Logged in successfully!')
    }, [])

    const logout = useCallback(() => {
        setToken('')
        setUser(null)
        setItems([])
        setFavorites([])
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        toast.success('Logged out')
    }, [])

    const addItem = useCallback(async (itemData, image) => {
        try {
            const newItem = await api.addItem(itemData, image)
            setItems((prev) => [newItem, ...prev])
            toast.success('Item added successfully!')
            return newItem
        } catch (err) {
            toast.error(err.message)
            throw err
        }
    }, [])

    const updateItem = useCallback(async (itemId, itemData, image) => {
        try {
            const updated = await api.updateItem(itemId, itemData, image)
            setItems((prev) => prev.map((item) => (item._id === itemId ? updated : item)))
            toast.success('Item updated successfully!')
            return updated
        } catch (err) {
            toast.error(err.message)
            throw err
        }
    }, [])

    const deleteItem = useCallback(async (itemId) => {
        try {
            await api.deleteItem(itemId)
            setItems((prev) => prev.filter((item) => item._id !== itemId))
            toast.success('Item deleted')
        } catch (err) {
            toast.error(err.message)
            throw err
        }
    }, [])

    const toggleFavorite = useCallback(async (itemId) => {
        try {
            const isFavorited = favorites.some((fav) => fav._id === itemId)
            if (isFavorited) {
                await api.removeFavorite(itemId)
                setFavorites((prev) => prev.filter((fav) => fav._id !== itemId))
                toast.success('Removed from favorites')
            } else {
                await api.saveFavorite(itemId)
                const item = items.find((i) => i._id === itemId)
                if (item) setFavorites((prev) => [...prev, item])
                toast.success('Added to favorites')
            }
        } catch (err) {
            toast.error(err.message)
        }
    }, [favorites, items])

    const value = {
        token,
        user,
        items,
        favorites,
        loading,
        error,
        loadItems,
        saveSession,
        logout,
        addItem,
        updateItem,
        deleteItem,
        toggleFavorite,
        setUser,
        setToken,
        setLoading,
        setError,
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
    const context = useContext(AppContext)
    if (!context) {
        throw new Error('useAppContext must be used within AppProvider')
    }
    return context
}
