import QuestionNumberItem from '../QuestionNumberItem'
import './index.css'

const QuestionPalette = ({
  totalQuestions,
  activeQuestionIndex,
  selectedAnswers,
  questionsList,
  onSelectQuestion,
}) => (
  <div className="palette-container">
    <h3 className="palette-heading">Questions ({totalQuestions})</h3>
    <ul className="palette-list">
      {questionsList.map((question, index) => (
        <QuestionNumberItem
          key={question.id}
          questionNumber={index + 1}
          isActive={index === activeQuestionIndex}
          isAnswered={selectedAnswers[question.id] !== undefined}
          onClick={() => onSelectQuestion(index)}
        />
      ))}
    </ul>
  </div>
)

export default QuestionPalette