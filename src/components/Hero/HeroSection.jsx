import React, { useState, useEffect } from 'react'
import { useCart } from '../../context/CartContext'
import './HeroSection.css'
import products from '../../data/products'

const HeroSection = () => {
  const { addToCart, getTotalItems, setIsCartOpen } = useCart()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const banners = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=600&fit=crop',
      title: 'Premium Electronics',
      description: 'Get up to 50% off on latest gadgets',
      buttonText: 'Shop Now',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200&h=600&fit=crop',
      title: 'Fashion Collection',
      description: 'Discover the latest trends',
      buttonText: 'Explore',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&h=600&fit=crop',
      title: 'Exclusive Jewelry',
      description: 'Elegance meets perfection',
      buttonText: 'View Collection',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200&h=600&fit=crop',
      title: 'Summer Sale',
      description: 'Limited time offers on selected items',
      buttonText: 'Shop Sale',
    },
  ]


  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const handleAddToCart = (product) => {
    addToCart(product)
    setIsCartOpen(true)
  }

  const calculateDiscount = (original, current) => {
    return Math.round(((original - current) / original) * 100)
  }

  return (
    <div className="hero-section">
      {/* Carousel Section */}
      <div className="carousel-section">
        <div className="carousel-container">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${banner.image}')`,
              }}
            >
              <div className="carousel-content">
                <h1 className="carousel-title">{banner.title}</h1>
                <p className="carousel-description">{banner.description}</p>
                <button className="carousel-btn">{banner.buttonText}</button>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button className="carousel-nav prev-btn" onClick={prevSlide}>
          ❮
        </button>
        <button className="carousel-nav next-btn" onClick={nextSlide}>
          ❯
        </button>

        {/* Indicators */}
        <div className="carousel-indicators">
          {banners.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            ></button>
          ))}
        </div>
      </div>

      {/* Featured Products Section */}
      <section className="featured-products">
        <div className="section-header">
          <h2>Featured Products</h2>
          <p>Discover our best-selling items</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              {/* Product Image Container */}
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="discount-badge">
                  -{calculateDiscount(product.originalPrice, product.price)}%
                </div>
                <div className="product-overlay">
                  <button
                    className="quick-view-btn"
                    onClick={() => setSelectedProduct(product)}
                  >
                    Quick View
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                {/* Rating */}
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="rating-text">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price Section */}
                <div className="product-price">
                  <span className="current-price">${product.price}</span>
                  <span className="original-price">${product.originalPrice}</span>
                </div>

                {/* Stock Status */}
                <div className="stock-status">
                  {product.inStock ? (
                    <span className="in-stock">✓ In Stock</span>
                  ) : (
                    <span className="out-of-stock">Out of Stock</span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <button
                  className="add-to-cart-btn"
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                >
                  🛒 Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick View Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>
              ✕
            </button>

            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>

              <div className="modal-info">
                <p className="modal-category">{selectedProduct.category}</p>
                <h2 className="modal-name">{selectedProduct.name}</h2>

                <div className="modal-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`star ${i < Math.floor(selectedProduct.rating) ? 'filled' : ''}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="rating-text">
                    {selectedProduct.rating} ({selectedProduct.reviews} reviews)
                  </span>
                </div>

                <div className="modal-price">
                  <span className="current-price">${selectedProduct.price}</span>
                  <span className="original-price">${selectedProduct.originalPrice}</span>
                  <span className="discount-percent">
                    -{calculateDiscount(selectedProduct.originalPrice, selectedProduct.price)}% OFF
                  </span>
                </div>

                <p className="modal-description">{selectedProduct.description}</p>

                <div className="modal-details">
                  <h4>Product Details</h4>
                  <ul>
                    <li>✓ High quality materials</li>
                    <li>✓ Free shipping on orders over $50</li>
                    <li>✓ 30-day money back guarantee</li>
                    <li>✓ 2-year warranty included</li>
                  </ul>
                </div>

                <div className="modal-actions">
                  <button
                    className="modal-add-to-cart"
                    onClick={() => {
                      handleAddToCart(selectedProduct)
                      setSelectedProduct(null)
                    }}
                  >
                    Add to Cart
                  </button>
                  <button className="modal-wishlist">
                    ♡ Wishlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HeroSection
