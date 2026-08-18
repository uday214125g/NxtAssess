import React from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const ASSESSMENT_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><rect x="60" y="30" width="280" height="240" rx="16" fill="%23f0f9ff" stroke="%23bae6fd" stroke-width="3"/><rect x="90" y="60" width="220" height="24" rx="6" fill="%230284c7"/><circle cx="110" cy="120" r="12" fill="%2338bdf8"/><rect x="135" y="112" width="150" height="16" rx="4" fill="%2394a3b8"/><circle cx="110" cy="165" r="12" fill="%2338bdf8"/><rect x="135" y="157" width="130" height="16" rx="4" fill="%2394a3b8"/><circle cx="110" cy="210" r="12" fill="%2338bdf8"/><rect x="135" y="202" width="160" height="16" rx="4" fill="%2394a3b8"/></svg>'

const Home = () => (
  <>
    <Header />
    <div className="home-container">
      <div className="instructions-card">
        <div className="instructions-content">
          <h1 className="instructions-heading">Instructions</h1>
          <ol className="instructions-list">
            <li className="instruction-item">Total Questions: 10</li>
            <li className="instruction-item">Types of Questions: MCQs</li>
            <li className="instruction-item">Duration: 10 Mins</li>
            <li className="instruction-item">
              Marking Scheme: Every Correct response, get 1 mark
            </li>
            <li className="instruction-item">
              All the progress will be lost, if you reload during the assessment
            </li>
          </ol>
          <Link to="/assessment" className="start-link">
            <button type="button" className="start-assessment-btn">
              Start Assessment
            </button>
          </Link>
        </div>
        <div className="assessment-image-container">
          <img
            src={ASSESSMENT_IMAGE}
            alt="assessment"
            className="assessment-image"
          />
        </div>
      </div>
    </div>
  </>
)

export default Home
