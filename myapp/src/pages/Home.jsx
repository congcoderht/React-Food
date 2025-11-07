import { Link } from "react-router-dom"
import "../styles/Home.css"

export default function Home() {
  return (
    <main className="home">
      <div className="hero">
        <h1>Chào mừng đến ReactFood</h1>
        <p>Thưởng thức những món ăn ngon nhất từ các quán hàng nổi tiếng</p>
        <img src="/vietnamese-food-restaurant.jpg" alt="Vietnamese food" />
        <Link to="/menu" className="btn-primary">
          Xem Menu
        </Link>
      </div>

      <section className="features">
        <div className="feature">
          <span className="feature-icon">⚡</span>
          <h3>Nhanh Chóng</h3>
          <p>Giao hàng nhanh trong 30 phút</p>
        </div>
        <div className="feature">
          <span className="feature-icon">👨‍🍳</span>
          <h3>Chất Lượng</h3>
          <p>Các đầu bếp giỏi chuẩn bị đồ ăn</p>
        </div>
        <div className="feature">
          <span className="feature-icon">💰</span>
          <h3>Giá Rẻ</h3>
          <p>Giá cạnh tranh nhất trên thị trường</p>
        </div>
      </section>
    </main>
  )
}
