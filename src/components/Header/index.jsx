import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const WEBSITE_LOGO =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50" width="220" height="50"><circle cx="28" cy="25" r="16" fill="%230284c7"/><path d="M22 25 L26 29 L35 20" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="52" y="32" font-family="sans-serif" font-size="22" font-weight="800" fill="%230284c7">NXT<tspan fill="%23334155" font-weight="600"> ASSESS</tspan></text></svg>'

const Header = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  return (
    <header className="header-container">
      <Link to="/" className="logo-link">
        <img src={WEBSITE_LOGO} alt="website logo" className="header-logo" />
      </Link>
      <button type="button" className="logout-btn" onClick={onClickLogout}>
        Logout
      </button>
    </header>
  )
}

export default Header
