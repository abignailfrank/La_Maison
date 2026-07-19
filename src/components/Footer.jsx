import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>La Maison</h3>
            <p>An extraordinary dining experience crafted with passion, tradition, and the finest ingredients from around the world.</p>
          </div>
          <div className="footer-col">
            <h4>Navigate</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Hours</h4>
            <ul>
              <li><a>Mon – Thu: 12pm – 10pm</a></li>
              <li><a>Fri – Sat: 12pm – 11pm</a></li>
              <li><a>Sunday: 1pm – 9pm</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a>123 Gourmet Avenue</a></li>
              <li><a>New York, NY 10001</a></li>
              <li><a href="tel:+12125550101">+1 (212) 555-0101</a></li>
              <li><a href="mailto:hello@lamaison.com">hello@lamaison.com</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} La Maison Restaurant. All rights reserved.</p>
          <div className="footer-socials">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
