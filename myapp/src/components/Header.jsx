"use client"

import { Link, useLocation } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import "../styles/Header.css"

export default function Header() {
  const { cart } = useContext(CartContext)
  const location = useLocation()

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🍜</span>
          <span className="logo-text">ReactFood</span>
        </Link>
        <nav className="nav">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Trang Chủ
          </Link>
          <Link to="/menu" className={location.pathname === "/menu" ? "active" : ""}>
            Menu
          </Link>
          <Link to="/login" className={location.pathname === "/login" ? "active" : ""}>
            Đăng Nhập
          </Link>
          <Link to="/cart" className={`cart-link ${location.pathname === "/cart" ? "active" : ""}`}>
            🛒 Giỏ ({cartCount})
          </Link>
        </nav>
      </div>
    </header>
  )
}
