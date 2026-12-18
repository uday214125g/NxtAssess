import {useState, useEffect, useRef} from 'react'
import './index.css'

const TOTAL_TIME = 600 // 10 minutes in seconds

const Timer = ({onTimeEnd}) => {
  const [timeRemaining, setTimeRemaining] = useState(TOTAL_TIME)
  const timerId = useRef(null)

  useEffect(() => {
    timerId.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timerId.current)
          onTimeEnd(TOTAL_TIME)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timerId.current)
  }, [onTimeEnd])

  const formatTime = seconds => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedSeconds = secs < 10 ? `0${secs}` : secs
    return `00:${formattedMinutes}:${formattedSeconds}`
  }

  return (
    <div className="timer-container">
      <p className="timer-label">Time Left</p>
      <p className="timer-value">{formatTime(timeRemaining)}</p>
    </div>
  )
}

export default Timer