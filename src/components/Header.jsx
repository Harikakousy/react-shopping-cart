function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <div>
        <h1>ShopSmart</h1>
        <p>React Shopping Project</p>
      </div>

      <button
        type="button"
        className="cart-button"
        onClick={onCartClick}
      >
        🛒 Cart ({cartCount})
      </button>
    </header>
  )
}

export default Header