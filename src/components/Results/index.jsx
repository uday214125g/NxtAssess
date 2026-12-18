import {useContext} from 'react'
import Header from '../Header'
import {EvaluationContext} from '../../context/EvaluationContext'
import './index.css'

const Results = props => {
  const {score, timeTaken, isTimeUp, resetAssessment, questionsList} = useContext(
    EvaluationContext,
  )

  const onClickReattempt = () => {
    resetAssessment()
    const {history} = props
    history.replace('/assessment')
  }

  const formatTimeTaken = seconds => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedSeconds = secs < 10 ? `0${secs}` : secs
    return `00:${formattedMinutes}:${formattedSeconds}`
  }

  const renderSubmittedView = () => (
    <div className="result-card">
      <img
        src="/submit-img.svg"
        alt="submit"
        className="result-image"
      />
      <h1 className="result-heading">Congrats! You completed the assessment.</h1>
      <div className="result-details">
        <p className="time-taken-text">
          Time Taken: <span>{formatTimeTaken(timeTaken)}</span>
        </p>
        <p className="score-text">
          Your Score: <span>{score}</span>/{questionsList.length}
        </p>
      </div>
      <button type="button" className="reattempt-btn" onClick={onClickReattempt}>
        Reattempt
      </button>
    </div>
  )

  const renderTimeUpView = () => (
    <div className="result-card">
      <img
        src="/time-up-img.svg"
        alt="time up"
        className="result-image"
      />
      <h1 className="result-heading">Time is up!</h1>
      <p className="timeup-desc">
        You did not complete the assessment within the time limit.
      </p>
      <p className="score-text">
        Your Score: <span>{score}</span>/{questionsList.length}
      </p>
      <button type="button" className="reattempt-btn" onClick={onClickReattempt}>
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