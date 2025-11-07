"use client"

import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import "../styles/Cart.css"

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useContext(CartContext)
  const navigate = useNavigate()
  const [confirmDelete, setConfirmDelete] = useState(null)

  const handleDelete = (id) => {
    removeFromCart(id)
    setConfirmDelete(null)
  }

  const totalPrice = getTotalPrice()
  const shippingFee = 0

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="empty-cart">
          <h2>Giỏ hàng trống</h2>
          <p>Chưa có món ăn nào trong giỏ hàng</p>
          <Link to="/menu" className="btn-primary">
            Tiếp tục mua sắm
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="cart-page">
      <div className="cart-container">
        <h1>Giỏ Hàng</h1>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image || "/placeholder.svg"} alt={item.name} className="item-image" />
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-category">{item.category}</p>
                  <p className="item-price">{item.price.toLocaleString()}đ</p>
                </div>

                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>

                <div className="item-total">
                  <p>{(item.price * item.quantity).toLocaleString()}đ</p>
                </div>

                <button className="btn-delete" onClick={() => setConfirmDelete(item.id)}>
                  🗑️ Xóa
                </button>

                {confirmDelete === item.id && (
                  <div className="confirm-modal">
                    <div className="confirm-content">
                      <p>Bạn có chắc chắn muốn xóa món ăn này?</p>
                      <div className="confirm-buttons">
                        <button className="btn-confirm" onClick={() => handleDelete(item.id)}>
                          Xóa
                        </button>
                        <button className="btn-cancel" onClick={() => setConfirmDelete(null)}>
                          Hủy
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Tóm tắt đơn hàng</h2>
            <div className="summary-row">
              <span>Tổng tiền:</span>
              <span className="total">{totalPrice.toLocaleString()}đ</span>
            </div>
            <div className="summary-row">
              <span>Phí vận chuyển:</span>
              <span className="total">Miễn phí</span>
            </div>
            <div className="summary-row final">
              <span>Tổng cộng:</span>
              <span className="final-total">{(totalPrice + shippingFee).toLocaleString()}đ</span>
            </div>
            <button className="btn-checkout" onClick={() => navigate("/checkout")}>
              Thanh Toán
            </button>
            <Link to="/menu" className="btn-continue">
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
