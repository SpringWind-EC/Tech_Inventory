import { NavLink, useNavigate } from 'react-router-dom'
import './Navbar.css'

import Button from '@mui/material/Button'

import { useAuth } from '../../AuthContext'

function Navbar() {
  const { isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar-logo">TECH INVENTORY</div>
      <nav className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/inventory">Inventory</NavLink>
        <NavLink to="/warehouses">Warehouse</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>

      {!isLoggedIn ? (
        <NavLink to="/login">Login</NavLink>
      ) : (
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Logout
        </Button>
      )}
    </header>
  )
}

export default Navbar
