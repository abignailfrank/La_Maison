import { useState } from 'react'
import axios from 'axios'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', guests: '2', message: '' })
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)
    try {
      await axios.post('/api/reservation', form)
      setStatus({ type: 'success', msg: 'Reservation request sent! We will confirm via email within 24 hours.' })
      setForm({ name: '', email: '', phone: '', date: '', guests: '2', message: '' })
    } catch {
      setStatus({ type: 'error', msg: 'Failed to send. Please call us directly at +1 (212) 555-0101.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="contact-hero">
        <div className="container">
          <h1>Get in Touch</h1>
          <p>Reserve a table or simply say hello — we'd love to hear from you.</p>
        </div>
      </div>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* INFO */}
            <div className="contact-info">
              <h2>Visit Us</h2>
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div>
                  <h4>Address</h4>
                  <p>123 Gourmet Avenue<br />New York, NY 10001</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">📞</div>
                <div>
                  <h4>Phone</h4>
                  <p>+1 (212) 555-0101</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">✉️</div>
                <div>
                  <h4>Email</h4>
                  <p>hello@lamaison.com</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">🕐</div>
                <div>
                  <h4>Opening Hours</h4>
                  <p>Mon – Thu: 12pm – 10pm<br />Fri – Sat: 12pm – 11pm<br />Sunday: 1pm – 9pm</p>
                </div>
              </div>
            </div>

            {/* FORM */}
            <div className="contact-form-card">
              <h2>Reserve a Table</h2>
              {status && <div className={`alert alert-${status.type}`}>{status.msg}</div>}
              <form onSubmit={submit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handle} required placeholder="John Smith" />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handle} required placeholder="john@example.com" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone</label>
                    <input name="phone" value={form.phone} onChange={handle} placeholder="+1 (212) 000-0000" />
                  </div>
                  <div className="form-group">
                    <label>Preferred Date *</label>
                    <input name="date" type="date" value={form.date} onChange={handle} required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Number of Guests</label>
                  <select name="guests" value={form.guests} onChange={handle}>
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Special Requests</label>
                  <textarea name="message" value={form.message} onChange={handle} placeholder="Dietary requirements, occasion, seating preference…" />
                </div>
                <button className="btn-submit" type="submit" disabled={loading}>
                  {loading ? 'Sending…' : 'Request Reservation'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
