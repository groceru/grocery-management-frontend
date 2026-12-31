import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBasket } from 'lucide-react'
import axios from 'axios'
import { useStore } from '../context/StoreContext'

export default function Login() {

  const { setUser } = useStore()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {

    e.preventDefault()

    setError('')
    setLoading(true)

    try {

      const response = await axios.post(
        'http://localhost:8086/users/login',
        {
          email: email.trim(),
          password: password
        }
      )

      if (response.status === 200) {

        const loggedInUser = response.data

        // Normalize the role
        const userRole = String(loggedInUser.role || '')
          .trim()
          .toUpperCase()

        // Save user information in StoreContext
        const userData = {
          name: loggedInUser.name,
          email: loggedInUser.email,
          role: userRole
        }

        setUser(userData)

        // Navigate based on role
        if (userRole === 'ADMIN') {

          navigate('/admin', { replace: true })

        } else if (userRole === 'CUSTOMER') {

          navigate('/', { replace: true })

        } else {

          setUser(null)
          setError('Your account role is not recognized.')

        }

      }

    } catch (err) {

      if (err.response) {

        if (err.response.status === 401) {
          setError('Invalid email or password. Please try again.')
        } else {
          setError('Login failed. Please try again.')
        }

      } else {

        setError('Unable to connect to the server. Please check your backend.')

      }

    } finally {

      setLoading(false)

    }

  }

  return (

    <main className="auth-page">

      <div className="auth-card">

        <div className="auth-icon">
          <ShoppingBasket size={28} />
        </div>

        <span className="eyebrow">
          WELCOME BACK
        </span>

        <h1>Good to see you.</h1>

        <p>Sign in to your FreshCart account.</p>

        <form onSubmit={submit} className="auth-form">

          <label>
            Email address

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />

          </label>

          <label>
            Password

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />

          </label>

          {error && (
            <p className="form-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="primary-btn full-btn"
            disabled={loading}
          >

            {loading ? 'Signing in...' : 'Sign in'}

          </button>

        </form>

        <p className="auth-switch">

          New to FreshCart?{' '}

          <Link to="/register">
            Create an account
          </Link>

        </p>

      </div>

    </main>

  )

}