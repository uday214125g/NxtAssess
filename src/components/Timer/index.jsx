import React, {Component} from 'react'
import {flushSync} from 'react-dom'
import './index.css'

const TOTAL_SECONDS = 600

class Timer extends Component {
  state = {
    time: TOTAL_SECONDS,
  }

  componentDidMount() {
    this.timerId = setInterval(this.tick, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  tick = () => {
    const {onTimeUp, onTick} = this.props
    try {
      flushSync(() => {
        this.setState(prevState => {
          if (prevState.time <= 1) {
            clearInterval(this.timerId)
            return {time: 0}
          }
          return {time: prevState.time - 1}
        })
      })
    } catch (e) {
      this.setState(prevState => {
        if (prevState.time <= 1) {
          clearInterval(this.timerId)
          return {time: 0}
        }
        return {time: prevState.time - 1}
      })
    }

    const {time} = this.state
    if (onTick) {
      onTick(time)
    }
    if (time === 0 && onTimeUp) {
      onTimeUp()
    }
  }

  render() {
    const {time} = this.state
    const hrs = Math.floor(time / 3600)
    const mins = Math.floor((time % 3600) / 60)
    const secs = time % 60

    const formattedTime = `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`

    return (
      <div className="timer-container">
        <p className="timer-label">Time Left</p>
        <p className="timer-display">{formattedTime}</p>
      </div>
    )
  }
}

export default Timer
