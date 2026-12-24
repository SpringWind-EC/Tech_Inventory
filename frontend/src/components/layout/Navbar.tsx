import { NavLink } from 'react-router-dom';
import './Navbar.css';



function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar-logo">TECH INVENTORY</div>
            <nav className="navbar-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/inventory">Inventory</NavLink>
                <NavLink to="/warehouses">Warehouse</NavLink>
                <NavLink to="/about">About</NavLink>
            </nav>

            <NavLink to="/login">Login</NavLink>
        </header>
    );
}

export default Navbar;