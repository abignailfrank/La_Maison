import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setErrors(v => ({ ...v, [e.target.name]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters.'
    if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Please enter a valid email address.'
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.'
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match.'
    return errs
  }

  const submit = async e => {
    e.preventDefault()
    setApiError('')
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await signup(form.name, form.email, form.password)
      navigate('/')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <h2>La Maison</h2>
          <p>Fine Dining Restaurant</p>
        </div>

        <h3 className="auth-title">Create Account</h3>
        <p className="auth-subtitle">Join us and enjoy exclusive benefits</p>

        {apiError && <div className="alert alert-error">{apiError}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              name="name" value={form.name} onChange={handle}
              required placeholder="John Smith" autoComplete="name"
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input
              name="email" type="email" value={form.email} onChange={handle}
              required placeholder="john@example.com" autoComplete="email"
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="password-toggle">
              <input
                name="password" type={showPwd ? 'text' : 'password'}
                value={form.password} onChange={handle}
                required placeholder="Min. 6 characters" autoComplete="new-password"
              />
              <button type="button" onClick={() => setShowPwd(v => !v)} aria-label="Toggle password">
                {showPwd ? '(o)' : ')'}
              </button>
            </div>
            {errors.password && <p className="form-error">{errors.password}</p>}
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input
              name="confirm" type={showPwd ? 'text' : 'password'}
              value={form.confirm} onChange={handle}
              required placeholder="Re-enter your password" autoComplete="new-password"
            />
            {errors.confirm && <p className="form-error">{errors.confirm}</p>}
          </div>
          <button className="btn-submit" type="submit" disabled={loading}>
            {loading ? 'Creating Account…' : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch" style={{ marginTop: '1.5rem' }}>
          Already have an account? <Link to="/login">Sign in here</Link>
        </p>
      </div>
    </div>
  )
}
