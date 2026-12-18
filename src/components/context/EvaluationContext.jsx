import React, {createContext, useState} from 'react'

export const EvaluationContext = createContext()

export const EvaluationContextProvider = ({children}) => {
  const [questionsList, setQuestionsList] = useState([])
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [timeTaken, setTimeTaken] = useState(0)
  const [score, setScore] = useState(0)
  const [isTimeUp, setIsTimeUp] = useState(false)

  const updateAnswer = (questionId, optionId) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionId,
    }))
  }

  const resetAssessment = () => {
    setSelectedAnswers({})
    setTimeTaken(0)
    setScore(0)
    setIsTimeUp(false)
  }

  const calculateScore = () => {
    let currentScore = 0
    questionsList.forEach(question => {
      const selectedOptionId = selectedAnswers[question.id]
      const correctOption = question.options.find(
        opt =>
          opt.is_correct === 'true' ||
          opt.isCorrect === true ||
          opt.is_correct === true,
      )
      if (correctOption && correctOption.id === selectedOptionId) {
        currentScore += 1
      }
    })
    setScore(currentScore)
    return currentScore
  }

  return (
    <EvaluationContext.Provider
      value={{
        questionsList,
        setQuestionsList,
        selectedAnswers,
        setSelectedAnswers,
        updateAnswer,
        timeTaken,
        setTimeTaken,
        score,
        setScore,
        calculateScore,
        resetAssessment,
        isTimeUp,
        setIsTimeUp,
      }}
    >
      {children}
    </EvaluationContext.Provider>
  )
}

export default EvaluationContext