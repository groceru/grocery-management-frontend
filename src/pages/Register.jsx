import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBasket } from 'lucide-react'
import axios from 'axios'

export default function Register() {

  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const submit = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {

      // Convert frontend fields into backend fields
      const userData = {
        name: form.name,
        email: form.email,
        mobileNumber: form.phone,
        password: form.password
      }

      // Send registration request to Spring Boot
      const response = await axios.post(
        'http://localhost:8086/users/register',
        userData
      )

      // Check backend success response
      if (response.data === 'user created ') {

        alert('Registration successful! Please login to continue shopping.')

        // Redirect to login page
        navigate('/login')

      } else {

        setError(
          typeof response.data === 'string'
            ? response.data
            : 'Registration failed. Please try again.'
        )

      }

    } catch (err) {

      if (err.response) {

        // Duplicate email validation
        if (err.response.status === 409) {

          setError('You are already registered. Please login.')

        } else {

          // Handle other backend errors
          const message = err.response.data

          setError(
            typeof message === 'string'
              ? message
              : message?.message || 'Registration failed. Please try again.'
          )

        }

      } else {

        // Backend connection error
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
          JOIN THE NEIGHBOURHOOD
        </span>

        <h1>Let’s get fresh.</h1>

        <p>Create an account to start shopping.</p>

        <form onSubmit={submit} className="auth-form">

          <label>
            Full name

            <input
              name="name"
              required
              value={form.name}
              onChange={change}
              placeholder="Your name"
            />

          </label>

          <label>
            Email address

            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={change}
              placeholder="you@example.com"
            />

          </label>

          <label>
            Phone number

            <input
              name="phone"
              type="tel"
              pattern="[0-9]{10}"
              required
              value={form.phone}
              onChange={change}
              placeholder="10-digit mobile number"
            />

          </label>

          <label>
            Password

            <input
              name="password"
              type="password"
              minLength="6"
              required
              value={form.password}
              onChange={change}
              placeholder="At least 6 characters"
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

            {loading ? 'Creating account...' : 'Create account'}

          </button>

        </form>

        <p className="auth-switch">

          Already have an account?{' '}

          <Link to="/login">
            Sign in
          </Link>

        </p>

      </div>

    </main>

  )
}