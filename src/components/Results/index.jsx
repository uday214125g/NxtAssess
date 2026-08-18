import React, {useContext} from 'react'
import {useNavigate} from 'react-router-dom'
import Header from '../Header'
import EvaluationContext from '../../context/EvaluationContext'
import './index.css'

const SUBMIT_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240" width="300" height="240"><circle cx="150" cy="120" r="80" fill="%23ecfdf5"/><path d="M120 70 h60 v40 a30 30 0 0 1 -60 0 z" fill="%23fbbf24"/><path d="M110 80 h10 v20 a10 10 0 0 1 -10 -20 z" fill="%23f59e0b"/><path d="M190 80 h-10 v20 a10 10 0 0 0 10 -20 z" fill="%23f59e0b"/><rect x="145" y="110" width="10" height="25" fill="%23d97706"/><rect x="130" y="135" width="40" height="12" rx="4" fill="%23b45309"/><circle cx="150" cy="90" r="10" fill="%23fef3c7"/></svg>'

const TIME_UP_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240" width="300" height="240"><circle cx="150" cy="120" r="70" fill="%23fff1f2" stroke="%23fda4af" stroke-width="4"/><circle cx="150" cy="120" r="50" fill="%23ffffff"/><polyline points="150,90 150,120 170,120" stroke="%23e11d48" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="144" y="42" width="12" height="10" rx="2" fill="%23e11d48"/></svg>'

const Results = () => {
  const {score, timeTaken, isTimeUp, onReattempt} =
    useContext(EvaluationContext)
  const navigate = useNavigate()

  const onClickReattempt = () => {
    onReattempt()
    navigate('/assessment', {replace: true})
  }

  const renderSubmittedView = () => (
    <div className="results-card">
      <img src={SUBMIT_IMAGE} alt="submit" className="result-status-image" />
      <h1 className="result-heading">Congrats! You completed the assessment</h1>
      <div className="result-detail-row">
        <p className="result-label">Time Taken</p>
        <p className="result-value">{timeTaken}</p>
      </div>
      <div className="result-detail-row">
        <p className="result-label">Your score</p>
        <p className="result-value">{score}</p>
      </div>
      <button
        type="button"
        className="reattempt-btn"
        onClick={onClickReattempt}
      >
        Reattempt
      </button>
    </div>
  )

  const renderTimeUpView = () => (
    <div className="results-card">
      <img src={TIME_UP_IMAGE} alt="time up" className="result-status-image" />
      <h1 className="result-heading">Time is up!</h1>
      <p className="result-description">
        You did not complete the assessment within the time
      </p>
      <div className="result-detail-row">
        <p className="result-label">Your score</p>
        <p className="result-value">{score}</p>
      </div>
      <button
        type="button"
        className="reattempt-btn"
        onClick={onClickReattempt}
      >
        Reattempt
      </button>
    </div>
  )

  return (
    <>
      <Header />
      <div className="results-container">
        {isTimeUp ? renderTimeUpView() : renderSubmittedView()}
      </div>
    </>
  )
}

export default Results
