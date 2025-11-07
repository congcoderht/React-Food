"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/Login.css"

export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const validateForm = () => {
    const newErrors = {}
    if (!formData.email) newErrors.email = "Vui lòng nhập email"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Email không hợp lệ"
    if (!formData.password) newErrors.password = "Vui lòng nhập mật khẩu"
    if (formData.password.length < 6) newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự"
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      const userData = {
        email: formData.email,
        loginTime: new Date().toLocaleString("vi-VN"),
      }
      localStorage.setItem("user", JSON.stringify(userData))
      setUser(userData)
      setLoading(false)
      navigate("/")
    }, 1000)
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
    setFormData({ email: "", password: "" })
  }

  if (user) {
    return (
      <main className="login-page">
        <div className="login-container">
          <div className="user-info">
            <div className="user-avatar">👤</div>
            <h2>Xin chào, {user.email}</h2>
            <p>Đã đăng nhập vào hệ thống ReactFood</p>
            <button className="btn-logout" onClick={handleLogout}>
              Đăng Xuất
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="login-page">
      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
          <h1>Đăng Nhập ReactFood</h1>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
              placeholder="demo@example.com"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Mật Khẩu *</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "error" : ""}
              placeholder="demo123"
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Đang đăng nhập..." : "Đăng Nhập"}
          </button>

          <div className="demo-info">
            <h3>Thông tin demo:</h3>
            <p>Email: demo@example.com</p>
            <p>Mật khẩu: demo123</p>
          </div>
        </form>
      </div>
    </main>
  )
}
