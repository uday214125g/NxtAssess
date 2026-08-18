import React, {
  useState,
  useEffect,
  useContext,
  useCallback,
  useRef,
} from 'react'
import {useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import Header from '../Header'
import Question from '../Question'
import AssessmentConfiguration from '../AssessmentConfiguration'
import EvaluationContext from '../../context/EvaluationContext'
import './index.css'

const FAILURE_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240" width="300" height="240"><circle cx="150" cy="120" r="70" fill="%23fef2f2"/><path d="M150 75 L195 155 L105 155 Z" fill="%23ef4444"/><rect x="147" y="105" width="6" height="25" rx="3" fill="white"/><circle cx="150" cy="142" r="4" fill="white"/></svg>'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const TOTAL_TIME_SECONDS = 600

const Assessment = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0)

  const navigate = useNavigate()
  const {
    questionsList,
    setQuestionsList,
    userAnswers,
    setUserAnswers,
    onSelectOption,
    onSubmitAssessment,
  } = useContext(EvaluationContext)

  const timeLeftRef = useRef(TOTAL_TIME_SECONDS)
  const userAnswersRef = useRef(userAnswers)
  userAnswersRef.current = userAnswers

  const formatTime = seconds => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleFinishAssessment = useCallback(
    (isTimeUp = false) => {
      const remainingSeconds = timeLeftRef.current
      const timeSpentSeconds = TOTAL_TIME_SECONDS - remainingSeconds
      const formattedTimeSpent = formatTime(timeSpentSeconds)
      onSubmitAssessment(formattedTimeSpent, isTimeUp, userAnswersRef.current)
      navigate('/results', {replace: true})
    },
    [onSubmitAssessment, navigate],
  )

  const getQuestions = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/assess/questions'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    try {
      const response = await fetch(url, options)
      if (response.ok === true) {
        const data = await response.json()
        const formattedQuestions = data.questions.map(each => ({
          id: each.id,
          questionText: each.question_text,
          optionsType: each.options_type || each.option_type,
          options: each.options.map(opt => ({
            id: opt.id,
            text: opt.text,
            imageUrl: opt.image_url,
            isCorrect: opt.is_correct,
            is_correct: opt.is_correct,
          })),
        }))

        setQuestionsList(formattedQuestions)

        const initialAnswers = {}
        if (
          formattedQuestions.length > 0 &&
          (formattedQuestions[0].optionsType === 'SINGLE_SELECT' ||
            formattedQuestions[0].optionsType === 'SINGLE SELECT') &&
          formattedQuestions[0].options?.length > 0
        ) {
          initialAnswers[formattedQuestions[0].id] =
            formattedQuestions[0].options[0].id
        }

        setUserAnswers(initialAnswers)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getQuestions()
  }, [])

  // When active question is SINGLE_SELECT, auto select first option
  useEffect(() => {
    if (questionsList.length > 0) {
      const activeQuestion = questionsList[activeQuestionIndex]
      if (
        activeQuestion &&
        (activeQuestion.optionsType === 'SINGLE_SELECT' ||
          activeQuestion.optionsType === 'SINGLE SELECT')
      ) {
        if (
          !userAnswers[activeQuestion.id] &&
          activeQuestion.options &&
          activeQuestion.options.length > 0
        ) {
          onSelectOption(activeQuestion.id, activeQuestion.options[0].id)
        }
      }
    }
  }, [activeQuestionIndex, questionsList, userAnswers, onSelectOption])

  const onClickNext = () => {
    if (activeQuestionIndex < questionsList.length - 1) {
      setActiveQuestionIndex(prev => prev + 1)
    }
  }

  const onChangeQuestion = index => {
    setActiveQuestionIndex(index)
  }

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <div className="loader" />
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-view-container">
      <img src={FAILURE_IMAGE} alt="failure view" className="failure-image" />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We are having some trouble processing your request. Please try again.
      </p>
      <button type="button" className="retry-btn" onClick={getQuestions}>
        Retry
      </button>
    </div>
  )

  const renderSuccessView = () => {
    const activeQuestion = questionsList[activeQuestionIndex]
    const answeredCount = Object.keys(userAnswers).length
    const unAnsweredCount = questionsList.length - answeredCount
    const isLastQuestion = activeQuestionIndex === questionsList.length - 1

    return (
      <div className="assessment-body">
        <div className="question-content-section">
          {activeQuestion && (
            <Question
              questionDetails={activeQuestion}
              questionNumber={activeQuestionIndex + 1}
              selectedOptionId={userAnswers[activeQuestion.id]}
              onSelectOption={onSelectOption}
            />
          )}
          <div className="next-button-container">
            {!isLastQuestion && (
              <button type="button" className="next-btn" onClick={onClickNext}>
                Next Question
              </button>
            )}
          </div>
        </div>
        <div className="sidebar-section">
          <AssessmentConfiguration
            questionsList={questionsList}
            activeQuestionIndex={activeQuestionIndex}
            userAnswers={userAnswers}
            answeredCount={answeredCount}
            unAnsweredCount={unAnsweredCount}
            onChangeQuestion={onChangeQuestion}
            onSubmitAssessment={() => handleFinishAssessment(false)}
            onTimeUp={() => handleFinishAssessment(true)}
            onTick={remainingSeconds => {
              timeLeftRef.current = remainingSeconds
            }}
          />
        </div>
      </div>
    )
  }

  const renderAssessmentContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <div className="assessment-container">{renderAssessmentContent()}</div>
    </>
  )
}

export default Assessment
