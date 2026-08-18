import React from 'react'
import QuestionNumberItem from '../QuestionNumberItem'
import './index.css'

const QuestionPalette = ({
  questionsList,
  activeQuestionIndex,
  userAnswers,
  answeredCount,
  unAnsweredCount,
  onChangeQuestion,
  onSubmitAssessment,
}) => (
  <div className="question-palette-card">
    <div className="status-indicators-container">
      <div className="status-item">
        <p className="badge answered-badge">{answeredCount}</p>
        <p className="status-label">Answered Questions</p>
      </div>
      <div className="status-item">
        <p className="badge unanswered-badge">{unAnsweredCount}</p>
        <p className="status-label">Unanswered Questions</p>
      </div>
    </div>
    <hr className="divider" />
    <h1 className="palette-heading">Questions ({questionsList.length})</h1>
    <ul className="question-numbers-list">
      {questionsList.map((question, index) => {
        const isAnswered = userAnswers[question.id] !== undefined
        const isActive = activeQuestionIndex === index

        return (
          <QuestionNumberItem
            key={question.id}
            questionNumber={index + 1}
            isActive={isActive}
            isAnswered={isAnswered}
            onClickQuestion={() => onChangeQuestion(index)}
          />
        )
      })}
    </ul>
    <button
      type="button"
      className="submit-assessment-btn"
      onClick={onSubmitAssessment}
    >
      Submit Assessment
    </button>
  </div>
)

export default QuestionPalette
