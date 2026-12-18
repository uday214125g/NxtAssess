import {useState, useEffect, useContext, useCallback} from 'react'
import Header from '../Header'
import Question from '../Question'
import QuestionPalette from '../QuestionPalette'
import Timer from '../Timer'
import {EvaluationContext} from '../../context/EvaluationContext'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Assessment = props => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0)

  const {
    questionsList,
    setQuestionsList,
    selectedAnswers,
    updateAnswer,
    calculateScore,
    setTimeTaken,
    setIsTimeUp,
    resetAssessment,
  } = useContext(EvaluationContext)

  const getQuestions = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    try {
      const response = await fetch('https://apis.ccbp.in/assess/questions')
      if (response.ok === true) {
        const data = await response.json()
        const formattedQuestions = data.questions.map(q => ({
          id: q.id,
          optionsType: q.options_type,
          questionText: q.question_text,
          options: q.options.map(opt => ({
            id: opt.id,
            text: opt.text,
            imageUrl: opt.image_url,
            isCorrect: opt.is_correct,
          })),
        }))
        setQuestionsList(formattedQuestions)
        resetAssessment()

        // Auto-select first options for SINGLE_SELECT questions
        const initialSelections = {}
        formattedQuestions.forEach(q => {
          if (q.optionsType === 'SINGLE_SELECT' && q.options.length > 0) {
            initialSelections[q.id] = q.options[0].id
          }
        })
        Object.entries(initialSelections).forEach(([qId, oId]) => updateAnswer(qId, oId))

        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [setQuestionsList])

  useEffect(() => {
    getQuestions()
  }, [getQuestions])

  const onSubmitAssessment = (timeElapsed = 0, timeUp = false) => {
    calculateScore()
    setTimeTaken(timeElapsed)
    setIsTimeUp(timeUp)
    const {history} = props
    history.replace('/results')
  }

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <div className="loader" />
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="failure-heading">Oops! Something went wrong</h1>
      <p className="failure-desc">We are having some trouble</p>
      <button type="button" className="retry-button" onClick={getQuestions}>
        Retry
      </button>
    </div>
  )

  const renderSuccessView = () => {
    const activeQuestion = questionsList[activeQuestionIndex]
    const isLastQuestion = activeQuestionIndex === questionsList.length - 1
    const answeredCount = Object.keys(selectedAnswers).length
    const unansweredCount = questionsList.length - answeredCount

    return (
      <div className="assessment-body">
        <div className="question-details-container">
          <Question
            questionDetails={activeQuestion}
            selectedOptionId={selectedAnswers[activeQuestion.id]}
            onSelectOption={optionId => updateAnswer(activeQuestion.id, optionId)}
            questionNumber={activeQuestionIndex + 1}
          />
          <div className="nav-buttons-container">
            {!isLastQuestion && (
              <button
                type="button"
                className="next-btn"
                onClick={() => setActiveQuestionIndex(prev => prev + 1)}
              >
                Next Question
              </button>
            )}
          </div>
        </div>
        <div className="palette-sidebar">
          <Timer onTimeEnd={timeTakenVal => onSubmitAssessment(timeTakenVal, true)} />
          <div className="summary-status">
            <p>Answered: {answeredCount}</p>
            <p>Unanswered: {unansweredCount}</p>
          </div>
          <QuestionPalette
            totalQuestions={questionsList.length}
            activeQuestionIndex={activeQuestionIndex}
            selectedAnswers={selectedAnswers}
            questionsList={questionsList}
            onSelectQuestion={index => setActiveQuestionIndex(index)}
          />
          <button
            type="button"
            className="submit-assessment-btn"
            onClick={() => onSubmitAssessment(0, false)}
          >
            Submit Assessment
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <Header />
      <div className="assessment-container">
        {apiStatus === apiStatusConstants.inProgress && renderLoadingView()}
        {apiStatus === apiStatusConstants.failure && renderFailureView()}
        {apiStatus === apiStatusConstants.success && renderSuccessView()}
      </div>
    </>
  )
}

export default Assessment