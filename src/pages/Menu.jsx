import { useState } from 'react'

const menuData = {
  All: [
    { emoji: '🥗', name: 'Heirloom Tomato Salad', desc: 'Heirloom tomatoes, burrata, basil oil, aged balsamic and fleur de sel.', price: '$22', tag: 'Vegetarian' },
    { emoji: '🍤', name: 'Pan-Seared Scallops', desc: 'Hokkaido scallops, cauliflower purée, crispy capers and brown butter.', price: '$38', tag: 'Starter' },
    { emoji: '🥩', name: 'Wagyu Beef Tenderloin', desc: 'A5 Wagyu, truffle butter, roasted asparagus and red wine reduction.', price: '$85', tag: 'Mains' },
    { emoji: '🦞', name: 'Butter Poached Lobster', desc: 'Maine lobster tail, saffron risotto and lemon beurre blanc.', price: '$72', tag: 'Mains' },
    { emoji: '🍝', name: 'Black Truffle Pasta', desc: 'Hand-rolled tagliolini, shaved black truffle, parmesan and egg yolk.', price: '$48', tag: 'Mains' },
    { emoji: '🐟', name: 'Miso-Glazed Sea Bass', desc: 'Chilean sea bass, white miso glaze, bok choy and ginger broth.', price: '$56', tag: 'Mains' },
    { emoji: '🍮', name: 'Crème Brûlée Royale', desc: 'Classic vanilla custard, caramelised sugar and fresh berries.', price: '$18', tag: 'Dessert' },
    { emoji: '🍫', name: 'Valrhona Chocolate Soufflé', desc: 'Warm dark chocolate soufflé, vanilla bean ice cream and raspberry coulis.', price: '$22', tag: 'Dessert' },
    { emoji: '🍷', name: 'Sommelier Wine Pairing', desc: 'Four curated wines paired with your multi-course meal by our sommelier.', price: '$65', tag: 'Drinks' },
  ],
  Starters: [
    { emoji: '🥗', name: 'Heirloom Tomato Salad', desc: 'Heirloom tomatoes, burrata, basil oil, aged balsamic and fleur de sel.', price: '$22', tag: 'Vegetarian' },
    { emoji: '🍤', name: 'Pan-Seared Scallops', desc: 'Hokkaido scallops, cauliflower purée, crispy capers and brown butter.', price: '$38', tag: 'Starter' },
    { emoji: '🫙', name: 'Foie Gras Torchon', desc: 'Duck foie gras, brioche, fig jam and micro herbs.', price: '$32', tag: 'Starter' },
    { emoji: '🍜', name: 'Lobster Bisque', desc: 'Classic lobster bisque, crème fraîche and chive oil.', price: '$26', tag: 'Soup' },
  ],
  Mains: [
    { emoji: '🥩', name: 'Wagyu Beef Tenderloin', desc: 'A5 Wagyu, truffle butter, roasted asparagus and red wine reduction.', price: '$85', tag: 'Signature' },
    { emoji: '🦞', name: 'Butter Poached Lobster', desc: 'Maine lobster tail, saffron risotto and lemon beurre blanc.', price: '$72', tag: 'Seafood' },
    { emoji: '🍝', name: 'Black Truffle Pasta', desc: 'Hand-rolled tagliolini, shaved black truffle, parmesan and egg yolk.', price: '$48', tag: 'Vegetarian' },
    { emoji: '🐟', name: 'Miso-Glazed Sea Bass', desc: 'Chilean sea bass, white miso glaze, bok choy and ginger broth.', price: '$56', tag: 'Seafood' },
    { emoji: '🍗', name: 'Roasted Poulet de Bresse', desc: 'Free-range chicken, morel mushrooms, tarragon jus and pomme purée.', price: '$45', tag: 'Poultry' },
  ],
  Desserts: [
    { emoji: '🍮', name: 'Crème Brûlée Royale', desc: 'Classic vanilla custard, caramelised sugar and fresh berries.', price: '$18', tag: 'Classic' },
    { emoji: '🍫', name: 'Valrhona Chocolate Soufflé', desc: 'Warm dark chocolate soufflé, vanilla bean ice cream and raspberry coulis.', price: '$22', tag: 'Hot' },
    { emoji: '🧁', name: 'Mille-Feuille', desc: 'Crispy puff pastry, vanilla diplomat cream and caramel glaze.', price: '$16', tag: 'Pastry' },
    { emoji: '🍓', name: 'Strawberry Pavlova', desc: 'Meringue, Chantilly cream, fresh strawberries and passion fruit.', price: '$17', tag: 'Cold' },
  ],
  Drinks: [
    { emoji: '🍷', name: 'Sommelier Wine Pairing', desc: 'Four curated wines paired with your meal by our sommelier.', price: '$65', tag: 'Wine' },
    { emoji: '🥂', name: 'Champagne Rosé', desc: 'Louis Roederer Brut Rosé, 750ml — perfect for celebrations.', price: '$120', tag: 'Champagne' },
    { emoji: '🍹', name: 'Signature Cocktails', desc: 'House-crafted seasonal cocktails — ask your server for today\'s list.', price: '$22', tag: 'Cocktail' },
    { emoji: '🫖', name: 'Herbal Tea Selection', desc: 'Rare teas from Japan, China and India — served in cast-iron pots.', price: '$12', tag: 'Non-Alcoholic' },
  ],
}

export default function Menu() {
  const [active, setActive] = useState('All')
  const tabs = Object.keys(menuData)
  const items = menuData[active]

  return (
    <>
      <div className="menu-hero">
        <div className="container">
          <h1>Our Menu</h1>
          <p>A symphony of flavours crafted from the world's finest ingredients.</p>
        </div>
      </div>

      <section className="menu-section">
        <div className="container">
          <div className="menu-tabs">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`menu-tab${active === tab ? ' active' : ''}`}
                onClick={() => setActive(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="menu-grid">
            {items.map(item => (
              <div className="menu-card" key={item.name}>
                <div className="menu-card-img">{item.emoji}</div>
                <div className="menu-card-body">
                  <div className="menu-card-top">
                    <h3>{item.name}</h3>
                    <span className="menu-price">{item.price}</span>
                  </div>
                  <p>{item.desc}</p>
                  <span className="menu-tag">{item.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
