import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.')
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

        <h3 className="auth-title">Welcome Back</h3>
        <p className="auth-subtitle">Sign in to your account</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              name="email" type="email" value={form.email} onChange={handle}
              required placeholder="john@example.com" autoComplete="email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="password-toggle">
              <input
                name="password" type={showPwd ? 'text' : 'password'}
                value={form.password} onChange={handle}
                required placeholder="Enter your password" autoComplete="current-password"
              />
              <button type="button" onClick={() => setShowPwd(v => !v)} aria-label="Toggle password">
                {showPwd ? '()' : '(o)'}
              </button>
            </div>
          </div>
          <button className="btn-submit" type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className="auth-divider"><span>New to La Maison?</span></div>
        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Create account</Link>
        </p>
      </div>
    </div>
  )
}
