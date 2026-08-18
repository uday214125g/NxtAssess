import React from 'react'
import './index.css'

const NOT_FOUND_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240" width="300" height="240"><rect x="40" y="40" width="220" height="160" rx="12" fill="%23f8fafc" stroke="%23cbd5e1" stroke-width="3"/><text x="85" y="135" font-family="sans-serif" font-size="48" font-weight="900" fill="%230284c7">404</text></svg>'

const NotFound = () => (
  <div className="not-found-container">
    <img src={NOT_FOUND_IMAGE} alt="not found" className="not-found-image" />
    <h1 className="not-found-heading">Page Not Found</h1>
    <p className="not-found-description">
      We are sorry, the page you requested could not be found
    </p>
  </div>
)

export default NotFound
