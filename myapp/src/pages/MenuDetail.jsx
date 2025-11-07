"use client"

import { useState, useContext } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import { CartContext } from "../context/CartContext"
import { MENU_ITEMS } from "../lib/menuData"
import "../styles/MenuDetail.css"

export default function MenuDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useContext(CartContext)
  const [quantity, setQuantity] = useState(1)

  const item = MENU_ITEMS.find((m) => m.id === Number.parseInt(id))
  const relatedItems = MENU_ITEMS.filter((m) => m.category === item?.category && m.id !== item.id)

  if (!item) {
    return (
      <main className="detail-page">
        <p>Không tìm thấy món ăn</p>
        <Link to="/menu">Quay lại Menu</Link>
      </main>
    )
  }

  const handleAddToCart = () => {
    addToCart({ ...item, quantity })
    setQuantity(1)
    navigate("/cart")
  }

  return (
    <main className="detail-page">
      <div className="detail-container">
        <Link to="/menu" className="back-link">
          ← Quay lại Menu
        </Link>

        <div className="detail-content">
          <div className="detail-image">
            <img src={item.image || "/placeholder.svg"} alt={item.name} />
          </div>

          <div className="detail-info">
            <span className="category-badge">{item.category}</span>
            <h1>{item.name}</h1>
            <p className="description">{item.description}</p>

            <div className="detail-rating">
              <span className="stars">★★★★★</span>
              <span className="rating-text">(128 đánh giá)</span>
            </div>

            <div className="price-section">
              <span className="price">{item.price.toLocaleString()}đ</span>
            </div>

            <div className="quantity-selector">
              <label>Số lượng:</label>
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
                />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <button className="btn-add-cart" onClick={handleAddToCart}>
              Thêm vào Giỏ Hàng
            </button>
          </div>
        </div>

        {relatedItems.length > 0 && (
          <section className="related-items">
            <h2>Các món ăn liên quan</h2>
            <div className="related-grid">
              {relatedItems.map((item) => (
                <Link key={item.id} to={`/menu/${item.id}`} className="related-card">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} />
                  <h4>{item.name}</h4>
                  <p>{item.price.toLocaleString()}đ</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
