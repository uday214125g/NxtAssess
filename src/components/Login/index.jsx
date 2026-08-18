import React, {useState} from 'react'
import {Navigate, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const WEBSITE_LOGO =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50" width="220" height="50"><circle cx="28" cy="25" r="16" fill="%230284c7"/><path d="M22 25 L26 29 L35 20" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="52" y="32" font-family="sans-serif" font-size="22" font-weight="800" fill="%230284c7">NXT<tspan fill="%23334155" font-weight="600"> ASSESS</tspan></text></svg>'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showSubmitError, setShowSubmitError] = useState(false)

  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitSuccess = token => {
    Cookies.set('jwt_token', token, {expires: 30})
    navigate('/', {replace: true})
  }

  const onSubmitFailure = message => {
    setShowSubmitError(true)
    setErrorMsg(message)
  }

  const onSubmitForm = async event => {
    event.preventDefault()
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg || data.error_message)
      }
    } catch (error) {
      onSubmitFailure('Something went wrong. Please try again.')
    }
  }

  return (
    <div className="login-page-container">
      <div className="login-card">
        <div className="login-logo-container">
          <img
            src={WEBSITE_LOGO}
            alt="login website logo"
            className="login-website-logo"
          />
        </div>
        <form className="login-form" onSubmit={onSubmitForm}>
          <div className="input-group">
            <label className="input-label" htmlFor="username">
              USERNAME
            </label>
            <input
              type="text"
              id="username"
              className="user-input"
              value={username}
              placeholder="Username"
              onChange={e => setUsername(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="input-label" htmlFor="password">
              PASSWORD
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              className="user-input"
              value={password}
              placeholder="Password"
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <div className="checkbox-container">
            <input
              type="checkbox"
              id="showPassword"
              className="checkbox-input"
              checked={showPassword}
              onChange={e => setShowPassword(e.target.checked)}
            />
            <label className="checkbox-label" htmlFor="showPassword">
              Show Password
            </label>
          </div>
          <button type="submit" className="login-button">
            Login
          </button>
          {showSubmitError && <p className="error-message">{errorMsg}</p>}
        </form>
      </div>
    </div>
  )
}

export default Login
