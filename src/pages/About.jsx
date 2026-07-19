const values = [
  { icon: '🌱', title: 'Sustainability', desc: 'We source responsibly, minimise waste and support local farmers and producers.' },
  { icon: '🎨', title: 'Creativity', desc: 'Our chefs push culinary boundaries, blending classical techniques with modern innovation.' },
  { icon: '💎', title: 'Excellence', desc: 'From ingredients to service, we pursue perfection in every single detail.' },
  { icon: '🤝', title: 'Community', desc: 'We believe in giving back — partnering with local charities and food banks.' },
]

const team = [
  { emoji: '👨‍🍳', name: 'Chef Étienne Moreau', role: 'Executive Chef', bio: 'Michelin ★★ — 20 years in Paris & New York kitchens.' },
  { emoji: '👩‍🍳', name: 'Chef Sofia Reyes', role: 'Pastry Chef', bio: 'Award-winning pastry artisan with a passion for French patisserie.' },
  { emoji: '🍷', name: 'James Whitmore', role: 'Head Sommelier', bio: 'Master Sommelier with expertise in Old World and New World wines.' },
  { emoji: '🎩', name: 'Isabelle Laurent', role: 'Maître d\'Hôtel', bio: 'Over 15 years ensuring guests receive impeccable, personalised service.' },
]

export default function About() {
  return (
    <>
      <div className="about-hero">
        <div className="container">
          <h1>Our Story</h1>
          <p>Passion, tradition, and the pursuit of perfection since 2009.</p>
        </div>
      </div>

      {/* STORY */}
      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-img-placeholder">🍽️</div>
            <div className="about-text">
              <h2>A Legacy of Exceptional Dining</h2>
              <div className="gold-divider" style={{ margin: '1rem 0 1.5rem' }} />
              <p>Founded in 2009 by Chef Étienne Moreau, La Maison was born from a simple belief: that a great meal is more than food — it is an experience that lingers in memory long after the last bite.</p>
              <p>Our restaurant is a marriage of classical French technique and seasonal, locally-sourced ingredients. Every dish on our menu tells a story — of the farmer who grew the produce, the artisan who aged the cheese, and the chef who transformed them into something extraordinary.</p>
              <p>Over fifteen years, we have been honoured with two Michelin stars, multiple James Beard nominations, and — most importantly — the loyalty of guests who return again and again.</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="gold-divider" />
          <div className="values-grid">
            {values.map(v => (
              <div className="value-card" key={v.title}>
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet the Team</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">The extraordinary people behind every extraordinary meal.</p>
          <div className="team-grid">
            {team.map(m => (
              <div className="team-card" key={m.name}>
                <div className="team-avatar">{m.emoji}</div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
                <small>{m.bio}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
