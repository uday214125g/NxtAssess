import React from 'react'
import './index.css'

const QuestionNumberItem = ({
  questionNumber,
  isActive,
  isAnswered,
  onClickQuestion,
}) => {
  let buttonClassName = 'question-number-btn'
  if (isActive) {
    buttonClassName += ' active-question'
  } else if (isAnswered) {
    buttonClassName += ' answered-question'
  }

  return (
    <li className="question-number-item">
      <button
        type="button"
        className={buttonClassName}
        onClick={onClickQuestion}
      >
        {questionNumber}
      </button>
    </li>
  )
}

export default QuestionNumberItem
