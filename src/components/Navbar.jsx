
const Navbar = ({ cartCount, toggleCart, setCategory }) => {
  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <a href="#" className="logo" onClick={() => setCategory('All')}>AURUM</a>

        <ul className="nav-links">
          <li><a href="#" className="nav-link" onClick={() => setCategory('All')}>New Arrivals</a></li>
          <li><a href="#" className="nav-link" onClick={() => setCategory('Men')}>Men</a></li>
          <li><a href="#" className="nav-link" onClick={() => setCategory('Women')}>Women</a></li>
          <li><a href="#" className="nav-link" onClick={() => setCategory('Accessories')}>Accessories</a></li>
        </ul>

        <div className="nav-icons">
          <a href="#" className="nav-link">Search</a>
          <a href="#" className="nav-link">Account</a>
          <div className="cart-icon" onClick={toggleCart}>
            <span>Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
