import { Link } from 'react-router-dom'

const specials = [
  { emoji: '🥩', name: 'Wagyu Beef Tenderloin', desc: 'Grade A5 Wagyu with truffle butter, roasted asparagus and red wine reduction.', price: '$85', tag: 'Chef\'s Pick' },
  { emoji: '🦞', name: 'Butter Poached Lobster', desc: 'Maine lobster tail, saffron risotto, lemon beurre blanc and micro greens.', price: '$72', tag: 'Seasonal' },
  { emoji: '🍮', name: 'Crème Brûlée Royale', desc: 'Classic vanilla custard with caramelised sugar crust and fresh berries.', price: '$18', tag: 'Dessert' },
]

const features = [
  { icon: '👨‍🍳', title: 'Master Chefs', desc: 'Michelin-trained culinary artists dedicated to perfection in every dish.' },
  { icon: '🌿', title: 'Farm to Table', desc: 'Locally sourced, seasonal ingredients delivered fresh daily from trusted farms.' },
  { icon: '🍷', title: 'Premium Wine', desc: 'Curated cellar with over 400 labels from the world\'s finest vineyards.' },
  { icon: '✨', title: 'Fine Ambiance', desc: 'An elegant atmosphere designed to make every occasion unforgettable.' },
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">✦ Award-Winning Restaurant</div>
            <h1>Taste the Art of<br /><span>Fine Dining</span></h1>
            <p>Experience a culinary journey where every dish tells a story — crafted with passion, served with elegance.</p>
            <div className="hero-buttons">
              <Link to="/menu" className="btn-primary">Explore Our Menu</Link>
              <Link to="/contact" className="btn-outline">Reserve a Table</Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">15+</div>
                <div className="hero-stat-label">Years of Excellence</div>
              </div>
              <div>
                <div className="hero-stat-num">200+</div>
                <div className="hero-stat-label">Signature Dishes</div>
              </div>
              <div>
                <div className="hero-stat-num">98%</div>
                <div className="hero-stat-label">Happy Guests</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose La Maison?</h2>
          <div className="gold-divider" />
          <div className="features-grid">
            {features.map(f => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALS */}
      <section className="specials">
        <div className="container">
          <h2 className="section-title">Today's Specials</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">Handpicked by our Executive Chef — available for a limited time.</p>
          <div className="specials-grid">
            {specials.map(s => (
              <div className="special-card" key={s.name}>
                <div className="special-img">{s.emoji}</div>
                <div className="special-body">
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                  <div className="special-footer">
                    <span className="special-price">{s.price}</span>
                    <span className="menu-tag">{s.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVATION CTA */}
      <section className="reservation-cta">
        <div className="container">
          <h2>Ready for Unforgettable Dishes?</h2>
          <p>Join us for an experience where every detail will be delicious .</p>
          <div className="reservation-cta-buttons">
            <Link to="/contact" className="btn-primary">Reserve a Table</Link>
            <Link to="/menu" className="btn-outline">View Full Menu</Link>
          </div>
        </div>
      </section>
    </>
  )
}
