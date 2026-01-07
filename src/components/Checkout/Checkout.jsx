import React, { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'
import './Checkout.css'

const Checkout = () => {
  const { cartItems, getTotalPrice, clearCart, setIsCartOpen } = useCart()
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Shipping, 2: Payment, 3: Review, 4: Success
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  })
  const [errors, setErrors] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const validateShipping = () => {
    const newErrors = {}
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.address.trim()) newErrors.address = 'Address is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.state.trim()) newErrors.state = 'State is required'
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePayment = () => {
    const newErrors = {}
    if (!formData.cardName.trim()) newErrors.cardName = 'Card holder name is required'
    if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required'
    if (formData.cardNumber.length !== 16) newErrors.cardNumber = 'Card number must be 16 digits'
    if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required'
    if (!formData.cvv.trim()) newErrors.cvv = 'CVV is required'
    if (formData.cvv.length !== 3) newErrors.cvv = 'CVV must be 3 digits'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNextStep = () => {
    if (step === 1) {
      if (validateShipping()) {
        setStep(2)
      }
    } else if (step === 2) {
      if (validatePayment()) {
        setStep(3)
      }
    }
  }

  const handlePreviousStep = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handlePlaceOrder = () => {
    // Process payment (simulated)
    setStep(4)
    clearCart()
    setIsCartOpen(false)
  }

  const handleBackToShop = () => {
    navigate('/')
  }

  if (cartItems.length === 0 && step !== 4) {
    return (
      <div className="checkout-empty">
        <div className="empty-message">
          <h2>Your cart is empty</h2>
          <p>Add items to your cart before proceeding to checkout</p>
          <button className="back-to-shop-btn" onClick={handleBackToShop}>
            Back to Shop
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        {/* Progress Steps */}
        {step !== 4 && (
          <div className="checkout-steps">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>
              <span className="step-number">1</span>
              <span className="step-label">Shipping</span>
            </div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>
              <span className="step-number">2</span>
              <span className="step-label">Payment</span>
            </div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>
              <span className="step-number">3</span>
              <span className="step-label">Review</span>
            </div>
          </div>
        )}

        <div className="checkout-main">
          {/* Main Content */}
          <div className="checkout-form">
            {step === 1 && (
              <div className="form-section">
                <h2>Shipping Address</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="John"
                    />
                    {errors.firstName && <span className="error">{errors.firstName}</span>}
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Doe"
                    />
                    {errors.lastName && <span className="error">{errors.lastName}</span>}
                  </div>
                  <div className="form-group full">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                    />
                    {errors.email && <span className="error">{errors.email}</span>}
                  </div>
                  <div className="form-group full">
                    <label>Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                    />
                    {errors.phone && <span className="error">{errors.phone}</span>}
                  </div>
                  <div className="form-group full">
                    <label>Address *</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="123 Main Street"
                    />
                    {errors.address && <span className="error">{errors.address}</span>}
                  </div>
                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="New York"
                    />
                    {errors.city && <span className="error">{errors.city}</span>}
                  </div>
                  <div className="form-group">
                    <label>State *</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="NY"
                    />
                    {errors.state && <span className="error">{errors.state}</span>}
                  </div>
                  <div className="form-group">
                    <label>ZIP Code *</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      placeholder="10001"
                    />
                    {errors.zipCode && <span className="error">{errors.zipCode}</span>}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-section">
                <h2>Payment Information</h2>
                <div className="payment-methods">
                  <div className="payment-method active">
                    <input type="radio" id="credit-card" name="payment" defaultChecked />
                    <label htmlFor="credit-card">Credit/Debit Card</label>
                  </div>
                </div>
                <div className="form-grid" style={{ marginTop: '2rem' }}>
                  <div className="form-group full">
                    <label>Card Holder Name *</label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                    />
                    {errors.cardName && <span className="error">{errors.cardName}</span>}
                  </div>
                  <div className="form-group full">
                    <label>Card Number *</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength="16"
                    />
                    {errors.cardNumber && <span className="error">{errors.cardNumber}</span>}
                  </div>
                  <div className="form-group">
                    <label>Expiry Date (MM/YY) *</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="12/25"
                      maxLength="5"
                    />
                    {errors.expiryDate && <span className="error">{errors.expiryDate}</span>}
                  </div>
                  <div className="form-group">
                    <label>CVV *</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      maxLength="3"
                    />
                    {errors.cvv && <span className="error">{errors.cvv}</span>}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-section">
                <h2>Order Review</h2>
                <div className="review-section">
                  <h3>Shipping Address</h3>
                  <p>
                    {formData.firstName} {formData.lastName}
                  </p>
                  <p>{formData.address}</p>
                  <p>
                    {formData.city}, {formData.state} {formData.zipCode}
                  </p>
                  <p>Email: {formData.email}</p>
                  <p>Phone: {formData.phone}</p>

                  <h3 style={{ marginTop: '2rem' }}>Payment Method</h3>
                  <p>Card: {formData.cardName}</p>
                  <p>Card Number: •••• •••• •••• {formData.cardNumber.slice(-4)}</p>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="success-section">
                <div className="success-icon">✓</div>
                <h2>Order Placed Successfully!</h2>
                <p>Thank you for your purchase.</p>
                <div className="order-info">
                  <p>
                    <strong>Order Number:</strong> #ORD-{Math.floor(Math.random() * 1000000)}
                  </p>
                  <p>
                    <strong>Total Amount:</strong> ${getTotalPrice().toFixed(2)}
                  </p>
                  <p>A confirmation email has been sent to {formData.email}</p>
                </div>
                <button className="back-to-shop-btn" onClick={handleBackToShop}>
                  Back to Shop
                </button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="summary-items">
              {cartItems.map((item) => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.name} />
                  <div className="summary-item-details">
                    <p className="item-name">{item.name}</p>
                    <p className="item-qty">Qty: {item.quantity}</p>
                  </div>
                  <p className="item-price">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="summary-divider"></div>

            <div className="summary-totals">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="total-row">
                <span>Tax:</span>
                <span>${(getTotalPrice() * 0.1).toFixed(2)}</span>
              </div>
              <div className="total-row final-total">
                <span>Total:</span>
                <span>${(getTotalPrice() + getTotalPrice() * 0.1).toFixed(2)}</span>
              </div>
            </div>

            {step !== 4 && (
              <div className="checkout-actions">
                {step > 1 && (
                  <button className="btn-secondary" onClick={handlePreviousStep}>
                    ← Previous
                  </button>
                )}
                {step < 3 && (
                  <button className="btn-primary" onClick={handleNextStep}>
                    Next →
                  </button>
                )}
                {step === 3 && (
                  <button className="btn-primary" onClick={handlePlaceOrder}>
                    Place Order
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
