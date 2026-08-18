import React from 'react'
import Timer from '../Timer'
import QuestionPalette from '../QuestionPalette'
import './index.css'

const AssessmentConfiguration = ({
  questionsList,
  activeQuestionIndex,
  userAnswers,
  answeredCount,
  unAnsweredCount,
  onChangeQuestion,
  onSubmitAssessment,
  onTimeUp,
  onTick,
}) => (
  <div className="assessment-configuration-container">
    <Timer onTimeUp={onTimeUp} onTick={onTick} />
    <QuestionPalette
      questionsList={questionsList}
      activeQuestionIndex={activeQuestionIndex}
      userAnswers={userAnswers}
      answeredCount={answeredCount}
      unAnsweredCount={unAnsweredCount}
      onChangeQuestion={onChangeQuestion}
      onSubmitAssessment={onSubmitAssessment}
    />
  </div>
)

export default AssessmentConfiguration
