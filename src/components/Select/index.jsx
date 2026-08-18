import React from 'react'
import './index.css'

const Select = ({options, selectedOptionId, onChangeOption}) => {
  const handleChange = event => {
    onChangeOption(event.target.value)
  }

  return (
    <div className="select-container">
      <select
        className="single-select-dropdown"
        value={selectedOptionId}
        onChange={handleChange}
      >
        {options.map(option => (
          <option key={option.id} value={option.id}>
            {option.text}
          </option>
        ))}
      </select>
      <p className="single-select-default-text">
        First option is selected by default
      </p>
    </div>
  )
}

export default Select
