import { useEffect, useState } from 'react'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    category: 'Electronics',
    rating: 4.7,
    reviews: 1342,
    description: 'Comfortable wireless headphones with clear sound.',
    image: 'https://placehold.co/600x400?text=Headphones',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 129.99,
    category: 'Electronics',
    rating: 4.5,
    reviews: 926,
    description: 'Track fitness, notifications, and daily activity.',
    image: 'https://placehold.co/600x400?text=Smart+Watch',
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 64.99,
    category: 'Fashion',
    rating: 4.6,
    reviews: 2104,
    description: 'Lightweight shoes designed for everyday comfort.',
    image: 'https://placehold.co/600x400?text=Running+Shoes',
  },
  {
    id: 4,
    name: 'Travel Backpack',
    price: 49.99,
    category: 'Fashion',
    rating: 4.4,
    reviews: 745,
    description: 'Spacious backpack with multiple storage compartments.',
    image: 'https://placehold.co/600x400?text=Backpack',
  },
  {
    id: 5,
    name: 'Coffee Maker',
    price: 89.99,
    category: 'Home',
    rating: 4.8,
    reviews: 1678,
    description: 'Easy-to-use coffee maker for fresh morning coffee.',
    image: 'https://placehold.co/600x400?text=Coffee+Maker',
  },
  {
    id: 6,
    name: 'Desk Lamp',
    price: 34.99,
    category: 'Home',
    rating: 4.3,
    reviews: 513,
    description: 'Adjustable desk lamp with multiple brightness levels.',
    image: 'https://placehold.co/600x400?text=Desk+Lamp',
  },
]

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('shoppingCart')
      return savedCart ? JSON.parse(savedCart) : []
    } catch {
      return []
    }
  })

  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    address: '',
  })

  useEffect(() => {
    localStorage.setItem('shoppingCart', JSON.stringify(cart))
  }, [cart])

  function addToCart(product) {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === product.id,
      )

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...previousCart, { ...product, quantity: 1 }]
    })
  }

  function increaseQuantity(productId) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    )
  }

  function decreaseQuantity(productId) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  function removeFromCart(productId) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== productId),
    )
  }

  function handleCustomerChange(event) {
    const { name, value } = event.target

    setCustomer((previousCustomer) => ({
      ...previousCustomer,
      [name]: value,
    }))
  }

  function placeOrder(event) {
    event.preventDefault()

    if (cart.length === 0) {
      alert('Your cart is empty.')
      return
    }

    alert(`Thank you, ${customer.name}! Your order has been placed.`)

    setCart([])
    setCustomer({
      name: '',
      email: '',
      address: '',
    })
    setIsCheckoutOpen(false)
    setIsCartOpen(false)
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        onCartClick={() =>
          setIsCartOpen((previousValue) => !previousValue)
        }
      />

      <main className="main-content">
        <section className="hero-section">
          <p className="hero-label">SHOPSMART COLLECTION</p>
          <h2>Find products you will love</h2>
          <p>
            Explore electronics, fashion, and home products in one
            simple React shopping experience.
          </p>
        </section>

        <section className="filters">
          <input
            type="search"
            placeholder="Search products..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />

          <select
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home">Home</option>
          </select>
        </section>

        <section>
          <div className="section-heading">
            <h2>Featured Products</h2>
            <p>{filteredProducts.length} products found</p>
          </div>

          {filteredProducts.length === 0 ? (
            <p className="empty-message">
              No products match your search.
            </p>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}
        </section>

        {isCartOpen && (
          <section className="cart-section">
            <div className="section-heading">
              <h2>Your Cart</h2>

              {cart.length > 0 && (
                <button
                  type="button"
                  className="clear-button"
                  onClick={() => setCart([])}
                >
                  Clear Cart
                </button>
              )}
            </div>

            {cart.length === 0 ? (
              <p className="empty-message">Your cart is empty.</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>${item.price.toFixed(2)}</p>
                      </div>

                      <div className="quantity-controls">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          +
                        </button>
                      </div>

                      <p className="item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>

                      <button
                        type="button"
                        className="remove-button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </article>
                  ))}
                </div>

                <div className="cart-summary">
                  <h3>Total: ${cartTotal.toFixed(2)}</h3>

                  <button
                    type="button"
                    className="checkout-button"
                    onClick={() => setIsCheckoutOpen(true)}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        {isCheckoutOpen && (
          <section className="checkout-section">
            <div className="checkout-header">
              <h2>Checkout</h2>

              <button
                type="button"
                className="close-button"
                onClick={() => setIsCheckoutOpen(false)}
              >
                Close
              </button>
            </div>

            <form className="checkout-form" onSubmit={placeOrder}>
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  value={customer.name}
                  onChange={handleCustomerChange}
                  required
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={customer.email}
                  onChange={handleCustomerChange}
                  required
                />
              </label>

              <label>
                Delivery Address
                <textarea
                  name="address"
                  value={customer.address}
                  onChange={handleCustomerChange}
                  required
                />
              </label>

              <div className="checkout-total">
                <strong>
                  Order Total: ${cartTotal.toFixed(2)}
                </strong>
              </div>

              <button type="submit" className="place-order-button">
                Place Order
              </button>
            </form>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>© 2026 ShopSmart. Built with React and Vite.</p>
      </footer>
    </div>
  )
}

export default App