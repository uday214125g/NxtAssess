import React, {createContext, useState, useCallback} from 'react'

const EvaluationContext = createContext({
  questionsList: [],
  setQuestionsList: () => {},
  userAnswers: {},
  setUserAnswers: () => {},
  onSelectOption: () => {},
  score: 0,
  timeTaken: '00:00:00',
  isTimeUp: false,
  onSubmitAssessment: () => {},
  onReattempt: () => {},
})

export const EvaluationProvider = ({children}) => {
  const [questionsList, setQuestionsList] = useState([])
  const [userAnswers, setUserAnswers] = useState({})
  const [score, setScore] = useState(0)
  const [timeTaken, setTimeTaken] = useState('00:00:00')
  const [isTimeUp, setIsTimeUp] = useState(false)

  const onSelectOption = useCallback((questionId, optionId) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: optionId,
    }))
  }, [])

  const calculateScore = useCallback(
    (answers, currentQuestions = questionsList) => {
      let calculatedScore = 0
      currentQuestions.forEach(question => {
        const selectedOptionId = answers[question.id]
        if (selectedOptionId) {
          const selectedOption = question.options?.find(
            opt => opt.id === selectedOptionId,
          )
          if (selectedOption) {
            const isCorrect =
              selectedOption.isCorrect === 'TRUE' ||
              selectedOption.isCorrect === true ||
              selectedOption.isCorrect === 'true' ||
              selectedOption.is_correct === 'TRUE' ||
              selectedOption.is_correct === true ||
              selectedOption.is_correct === 'true'
            if (isCorrect) {
              calculatedScore += 1
            }
          }
        }
      })
      return calculatedScore
    },
    [questionsList],
  )

  const onSubmitAssessment = useCallback(
    (formattedTime, timeUp = false, answersToScore = userAnswers) => {
      const finalScore = calculateScore(answersToScore, questionsList)
      setScore(finalScore)
      setTimeTaken(formattedTime)
      setIsTimeUp(timeUp)
    },
    [calculateScore, questionsList, userAnswers],
  )

  const onReattempt = useCallback(() => {
    setUserAnswers({})
    setScore(0)
    setTimeTaken('00:00:00')
    setIsTimeUp(false)
  }, [])

  return (
    <EvaluationContext.Provider
      value={{
        questionsList,
        setQuestionsList,
        userAnswers,
        setUserAnswers,
        onSelectOption,
        score,
        timeTaken,
        isTimeUp,
        onSubmitAssessment,
        onReattempt,
      }}
    >
      {children}
    </EvaluationContext.Provider>
  )
}

export default EvaluationContext
