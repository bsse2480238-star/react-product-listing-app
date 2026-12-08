
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import ProductsPage from './pages/ProductsPage'
import UsersPage from './pages/UsersPage'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand navbar-dark bg-primary shadow-sm">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">
            API Directory
          </NavLink>
          <div className="navbar-nav">
            <NavLink className="nav-link" to="/" end>
              Products
            </NavLink>
            <NavLink className="nav-link" to="/users">
              Users
            </NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="*" element={<ProductsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
