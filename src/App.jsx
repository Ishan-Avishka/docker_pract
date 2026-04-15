import { useMemo, useState } from 'react'
import './App.css'

const categories = ['All', 'Outerwear', 'Essentials', 'Accessories', 'Footwear']

const products = [
  {
    id: 1,
    name: 'Apex Utility Jacket',
    category: 'Outerwear',
    price: 189,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=80',
    description: 'Water-resistant shell with thermal lining and removable hood.',
  },
  {
    id: 2,
    name: 'Daybreak Overshirt',
    category: 'Essentials',
    price: 119,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80',
    description: 'Heavy cotton overshirt designed for all-day layering.',
  },
  {
    id: 3,
    name: 'Northline Leather Tote',
    category: 'Accessories',
    price: 149,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80',
    description: 'Structured full-grain tote with reinforced handles.',
  },
  {
    id: 4,
    name: 'Atlas Knit Sneaker',
    category: 'Footwear',
    price: 139,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80',
    description: 'Breathable knit upper with lightweight performance sole.',
  },
  {
    id: 5,
    name: 'Harbor Wool Coat',
    category: 'Outerwear',
    price: 229,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=700&q=80',
    description: 'Tailored wool blend coat with premium satin interior.',
  },
  {
    id: 6,
    name: 'Core Rib Tee Set',
    category: 'Essentials',
    price: 59,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=700&q=80',
    description: 'Pack of two premium ribbed tees with clean silhouette.',
  },
]

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') {
      return products
    }

    return products.filter((product) => product.category === activeCategory)
  }, [activeCategory])

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingItem = previousCart.find((item) => item.id === product.id)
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

  const updateQuantity = (id, delta) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <p>Free express shipping for orders over $100</p>
        <p>30-day hassle-free returns</p>
      </header>

      <nav className="navbar section">
        <a href="#" className="brand" aria-label="Vista Atelier home">
          Vista Atelier
        </a>
        <ul className="nav-links" aria-label="Primary navigation">
          <li>
            <a href="#collections">Collections</a>
          </li>
          <li>
            <a href="#featured">Featured</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
        </ul>
        <button
          className="cart-button"
          onClick={() => setCartOpen((isOpen) => !isOpen)}
          aria-expanded={cartOpen}
          aria-controls="cart-drawer"
        >
          Cart
          <span>{totalItems}</span>
        </button>
      </nav>

      <main>
        <section className="hero section reveal">
          <div className="hero-copy">
            <p className="eyebrow">New season collection</p>
            <h1>Built for daily movement. Styled for elevated retail.</h1>
            <p>
              A premium storefront sample with professional UI patterns,
              conversion-ready sections, and modern commerce interactions.
            </p>
            <div className="hero-cta">
              <a href="#featured" className="button button-primary">
                Shop featured
              </a>
              <a href="#about" className="button button-ghost">
                Why customers trust us
              </a>
            </div>
          </div>
          <div className="hero-panel">
            <div>
              <p>Today only</p>
              <h2>15% Off Outerwear</h2>
            </div>
            <ul>
              <li>Premium materials</li>
              <li>Fast fulfillment</li>
              <li>Global shipping</li>
            </ul>
          </div>
        </section>

        <section id="collections" className="section reveal">
          <div className="section-head">
            <h2>Shop by category</h2>
            <p>Filter products by collection and discover curated essentials.</p>
          </div>
          <div className="chips" role="tablist" aria-label="Product categories">
            {categories.map((category) => (
              <button
                key={category}
                className={`chip ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
                role="tab"
                aria-selected={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section id="featured" className="section products reveal">
          <div className="section-head">
            <h2>Featured products</h2>
            <p>{filteredProducts.length} items available</p>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} loading="lazy" />
                <div className="product-content">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-meta">
                    <p>${product.price}</p>
                    <span>{product.rating} ★</span>
                  </div>
                  <button onClick={() => addToCart(product)}>Add to cart</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section trust reveal">
          <div>
            <h2>Designed to sell like a modern brand storefront</h2>
            <p>
              This sample combines strong visual hierarchy, trust-building content,
              and conversion-friendly product presentation to feel market-ready from
              day one.
            </p>
          </div>
          <div className="stats">
            <article>
              <h3>4.8/5</h3>
              <p>Average verified customer rating</p>
            </article>
            <article>
              <h3>48h</h3>
              <p>Average dispatch time worldwide</p>
            </article>
            <article>
              <h3>99%</h3>
              <p>Order accuracy backed by QA checks</p>
            </article>
          </div>
        </section>
      </main>

      <aside
        id="cart-drawer"
        className={`cart-drawer ${cartOpen ? 'open' : ''}`}
        aria-label="Shopping cart"
      >
        <div className="cart-header">
          <h2>Cart summary</h2>
          <button onClick={() => setCartOpen(false)} aria-label="Close cart">
            Close
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <div>
                  <p>{item.name}</p>
                  <small>${item.price}</small>
                </div>
                <div className="qty-controls">
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <footer className="cart-footer">
          <p>
            Subtotal <strong>${subtotal.toFixed(2)}</strong>
          </p>
          <button disabled={cart.length === 0}>Proceed to checkout</button>
        </footer>
      </aside>
    </div>
  )
}

export default App
