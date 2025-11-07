"use client"

import { useState, useMemo } from "react"
import { Link } from "react-router-dom"
import { MENU_ITEMS, CATEGORIES } from "../lib/menuData"
import "../styles/Menu.css"

export default function Menu() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  return (
    <main className="menu-page">
      <div className="menu-container">
        <h1>Menu ReactFood</h1>

        <div className="filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Tìm kiếm món ăn..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="categories">
            <button
              className={`category-btn ${selectedCategory === "all" ? "active" : ""}`}
              onClick={() => setSelectedCategory("all")}
            >
              Tất Cả
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div key={item.id} className="menu-card">
                <img src={item.image || "/placeholder.svg"} alt={item.name} className="menu-image" />
                <div className="menu-info">
                  <h3>{item.name}</h3>
                  <p className="category-badge">{item.category}</p>
                  <p className="description">{item.description}</p>
                  <div className="menu-footer">
                    <span className="price">{item.price.toLocaleString()}đ</span>
                    <Link to={`/menu/${item.id}`} className="btn-detail">
                      Chi Tiết
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">Không tìm thấy món ăn nào</p>
          )}
        </div>
      </div>
    </main>
  )
}
