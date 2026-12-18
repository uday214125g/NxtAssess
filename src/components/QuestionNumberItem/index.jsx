import './index.css'

const QuestionNumberItem = ({questionNumber, isActive, isAnswered, onClick}) => {
  let statusClass = 'unanswered-num'
  if (isActive) {
    statusClass = 'active-num'
  } else if (isAnswered) {
    statusClass = 'answered-num'
  }

  return (
    <li>
      <button type="button" className={`palette-btn ${statusClass}`} onClick={onClick}>
        {questionNumber}
      </button>
    </li>
  )
}

export default QuestionNumberItem