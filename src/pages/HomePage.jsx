import { useState, useMemo } from 'react'
import { Search, Filter } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import ItemCard from '../components/ItemCard'
import LoadingSpinner from '../components/LoadingSpinner'
import './HomePage.css'

export default function HomePage() {
  const { items, loading } = useAppContext()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return items.filter((item) => {
      const matchesFilter = filter === 'All' || item.itemType === filter
      const matchesText =
        q.length === 0 ||
        `${item.title} ${item.description} ${item.location}`
          .toLowerCase()
          .includes(q)
      return matchesFilter && matchesText
    })
  }, [items, search, filter])

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="home-header">
        <div className="header-content">
          <h1>Lost & Found Database</h1>
          <p>Help reunite people with their belongings</p>
        </div>

        <div className="search-section">
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search items, locations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filters">
            <Filter size={20} />
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All Items</option>
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No items found</h3>
          <p>{search ? 'Try adjusting your search' : 'Be the first to post an item'}</p>
        </div>
      ) : (
        <>
          <div className="results-info">
            <h2>
              {filtered.length} item{filtered.length !== 1 ? 's' : ''} found
            </h2>
          </div>
          <div className="items-grid">
            {filtered.map((item) => (
              <ItemCard key={item._id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
