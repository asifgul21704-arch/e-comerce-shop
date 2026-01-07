import React, { useMemo, useState } from 'react'
import { useCart } from '../context/CartContext'
import productsData from '../data/products'
import './Shop.css'

const uniqueCategories = (items) => [...new Set(items.map((p) => p.category))]

const Shop = () => {
  const { addToCart, setIsCartOpen } = useCart()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [maxPrice, setMaxPrice] = useState(1000)

  const categories = useMemo(() => ['All', ...uniqueCategories(productsData)], [])

  const filtered = useMemo(() => {
    return productsData.filter((p) => {
      if (category !== 'All' && p.category !== category) return false
      if (p.price > maxPrice) return false
      if (query && !p.name.toLowerCase().includes(query.toLowerCase()) && !p.description.toLowerCase().includes(query.toLowerCase())) return false
      return true
    })
  }, [query, category, maxPrice])

  const handleAdd = (product) => {
    addToCart(product)
    setIsCartOpen(true)
  }

  return (
    <div className="shop-page">
      <header className="shop-header">
        <h1>Shop</h1>
        <p>Browse products — use search and filters to narrow results.</p>
      </header>

      <div className="shop-controls">
        <input
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="shop-search"
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)} className="shop-select">
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <div className="price-filter">
          <label>Max Price: ${maxPrice}</label>
          <input type="range" min="10" max="1000" step="1" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
        </div>
      </div>

      <div className="shop-grid">
        {filtered.length === 0 && <div className="no-results">No products found.</div>}
        {filtered.map((p) => (
          <div key={p.id} className="shop-card">
            <div className="shop-image">
              <img src={p.image} alt={p.name} />
            </div>
            <div className="shop-info">
              <h3>{p.name}</h3>
              <p className="shop-desc">{p.description}</p>
              <div className="shop-meta">
                <span className="price">${p.price}</span>
                <span className="category">{p.category}</span>
              </div>
              <div className="shop-actions">
                <button onClick={() => handleAdd(p)} className="btn-add">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Shop
