import React, { useState } from 'react'
import './Sidebar.css'

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [expandedCategory, setExpandedCategory] = useState(null)
  const [selectedFilters, setSelectedFilters] = useState({
    category: [],
    priceRange: 'all',
    rating: null,
  })

  const categories = [
    { id: 1, name: 'Electronics', count: 45 },
    { id: 2, name: 'Fashion', count: 62 },
    { id: 3, name: 'Home & Kitchen', count: 38 },
    { id: 4, name: 'Sports & Outdoors', count: 28 },
    { id: 5, name: 'Books', count: 55 },
    { id: 6, name: 'Beauty & Personal Care', count: 41 },
  ]

  const priceRanges = [
    { id: 'all', label: 'All Prices', min: 0, max: Infinity },
    { id: 'under50', label: 'Under $50', min: 0, max: 50 },
    { id: '50to100', label: '$50 - $100', min: 50, max: 100 },
    { id: '100to200', label: '$100 - $200', min: 100, max: 200 },
    { id: '200to500', label: '$200 - $500', min: 200, max: 500 },
    { id: 'above500', label: 'Above $500', min: 500, max: Infinity },
  ]

  const ratings = [
    { stars: 5, label: '★★★★★' },
    { stars: 4, label: '★★★★' },
    { stars: 3, label: '★★★' },
    { stars: 2, label: '★★' },
    { stars: 1, label: '★' },
  ]

  const toggleCategory = (categoryId) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId)
  }

  const handleCategoryFilter = (categoryName) => {
    setSelectedFilters((prev) => ({
      ...prev,
      category: prev.category.includes(categoryName)
        ? prev.category.filter((cat) => cat !== categoryName)
        : [...prev.category, categoryName],
    }))
  }

  const handlePriceFilter = (priceId) => {
    setSelectedFilters((prev) => ({
      ...prev,
      priceRange: priceId,
    }))
  }

  const handleRatingFilter = (stars) => {
    setSelectedFilters((prev) => ({
      ...prev,
      rating: prev.rating === stars ? null : stars,
    }))
  }

  const clearAllFilters = () => {
    setSelectedFilters({
      category: [],
      priceRange: 'all',
      rating: null,
    })
  }

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
        {/* Close Button - Mobile */}
        <div className="sidebar-header">
          <h2>Filters</h2>
          <button className="close-btn" onClick={toggleSidebar}>
            ✕
          </button>
        </div>

        {/* Clear Filters Button */}
        <button className="clear-filters-btn" onClick={clearAllFilters}>
          Clear All Filters
        </button>

        {/* Categories Section */}
        <div className="filter-section">
          <h3 className="filter-title">Categories</h3>
          <div className="category-list">
            {categories.map((category) => (
              <div key={category.id} className="category-item">
                <label className="category-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedFilters.category.includes(category.name)}
                    onChange={() => handleCategoryFilter(category.name)}
                  />
                  <span className="checkmark"></span>
                  <span className="category-name">{category.name}</span>
                  <span className="category-count">({category.count})</span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range Section */}
        <div className="filter-section">
          <h3 className="filter-title">Price Range</h3>
          <div className="price-list">
            {priceRanges.map((range) => (
              <label key={range.id} className="price-radio">
                <input
                  type="radio"
                  name="price"
                  value={range.id}
                  checked={selectedFilters.priceRange === range.id}
                  onChange={() => handlePriceFilter(range.id)}
                />
                <span className="radio-checkmark"></span>
                <span className="price-label">{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating Section */}
        <div className="filter-section">
          <h3 className="filter-title">Rating</h3>
          <div className="rating-list">
            {ratings.map((rating) => (
              <label key={rating.stars} className="rating-checkbox">
                <input
                  type="radio"
                  name="rating"
                  value={rating.stars}
                  checked={selectedFilters.rating === rating.stars}
                  onChange={() => handleRatingFilter(rating.stars)}
                />
                <span className="rating-stars">{rating.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Featured Brands Section */}
        <div className="filter-section">
          <h3 className="filter-title">Brands</h3>
          <div className="brand-list">
            <label className="brand-checkbox">
              <input type="checkbox" />
              <span className="checkmark"></span>
              <span>Apple</span>
            </label>
            <label className="brand-checkbox">
              <input type="checkbox" />
              <span className="checkmark"></span>
              <span>Samsung</span>
            </label>
            <label className="brand-checkbox">
              <input type="checkbox" />
              <span className="checkmark"></span>
              <span>Nike</span>
            </label>
            <label className="brand-checkbox">
              <input type="checkbox" />
              <span className="checkmark"></span>
              <span>Sony</span>
            </label>
            <label className="brand-checkbox">
              <input type="checkbox" />
              <span className="checkmark"></span>
              <span>Canon</span>
            </label>
          </div>
        </div>

        {/* Apply Filters Button */}
        <button className="apply-filters-btn">
          Apply Filters
        </button>
      </aside>
    </>
  )
}

export default Sidebar
