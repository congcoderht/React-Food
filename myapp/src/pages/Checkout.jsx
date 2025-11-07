"use client"

import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import "../styles/Checkout.css"

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, getTotalPrice, clearCart } = useContext(CartContext)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  })
  const [errors, setErrors] = useState({})
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderCode, setOrderCode] = useState("")
  const [loading, setLoading] = useState(false)

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = "Vui lòng nhập tên"
    if (!formData.email.trim()) newErrors.email = "Vui lòng nhập email"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Email không hợp lệ"
    if (!formData.phone.trim()) newErrors.phone = "Vui lòng nhập số điện thoại"
    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) newErrors.phone = "Số điện thoại phải có 10 chữ số"
    if (!formData.address.trim()) newErrors.address = "Vui lòng nhập địa chỉ"
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      const code = `DH${Date.now()}`
      setOrderCode(code)

      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem("orders") || "[]")
      orders.push({
        code,
        ...formData,
        items: cart,
        total: getTotalPrice(),
        date: new Date().toLocaleString("vi-VN"),
      })
      localStorage.setItem("orders", JSON.stringify(orders))

      clearCart()
      setOrderComplete(true)
      setLoading(false)
    }, 1500)
  }

  if (cart.length === 0 && !orderComplete) {
    return (
      <main className="checkout-page">
        <div className="empty-message">
          <h2>Giỏ hàng trống</h2>
          <p>Vui lòng thêm món ăn vào giỏ hàng trước</p>
          <button className="btn-back" onClick={() => navigate("/menu")}>
            ← Quay lại Menu
          </button>
        </div>
      </main>
    )
  }

  if (orderComplete) {
    return (
      <main className="checkout-page">
        <div className="success-modal">
          <div className="success-icon">✓</div>
          <h2>Đặt hàng thành công!</h2>
          <p>
            Mã đơn hàng: <strong>{orderCode}</strong>
          </p>
          <div className="order-info">
            <p>Tên: {formData.name}</p>
            <p>Địa chỉ: {formData.address}</p>
            <p>Điện thoại: {formData.phone}</p>
            <p>Thời gian giao hàng dự kiến: 30-45 phút</p>
          </div>
          <div className="success-buttons">
            <button className="btn-home" onClick={() => navigate("/")}>
              Trang Chủ
            </button>
            <button className="btn-menu" onClick={() => navigate("/menu")}>
              Tiếp tục đặt hàng
            </button>
          </div>
        </div>
      </main>
    )
  }

  const totalPrice = getTotalPrice()

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <h1>Thanh Toán</h1>

        <div className="checkout-content">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Thông tin giao hàng</h2>

            <div className="form-group">
              <label htmlFor="name">Họ và Tên *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "error" : ""}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "error" : ""}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Số Điện Thoại *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? "error" : ""}
                placeholder="0912345678"
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="address">Địa Chỉ *</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? "error" : ""}
                rows="3"
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Đang xử lý..." : "Xác Nhận Đơn Hàng"}
            </button>
          </form>

          <div className="checkout-summary">
            <h2>Tóm tắt đơn hàng</h2>

            <div className="summary-items">
              {cart.map((item) => (
                <div key={item.id} className="summary-item">
                  <span>
                    {item.name} x{item.quantity}
                  </span>
                  <span>{(item.price * item.quantity).toLocaleString()}đ</span>
                </div>
              ))}
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <div className="total-row">
                <span>Tổng tiền:</span>
                <span>{totalPrice.toLocaleString()}đ</span>
              </div>
              <div className="total-row">
                <span>Phí vận chuyển:</span>
                <span>Miễn phí</span>
              </div>
              <div className="total-row final">
                <span>Tổng cộng:</span>
                <span className="final-amount">{totalPrice.toLocaleString()}đ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
