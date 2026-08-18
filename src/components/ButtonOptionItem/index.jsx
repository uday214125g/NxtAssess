import React from 'react'
import './index.css'

const ButtonOptionItem = ({optionDetails, isSelected, onSelectOption}) => {
  const {text} = optionDetails
  const optionBtnClassName = isSelected
    ? 'default-option-btn selected-default-option'
    : 'default-option-btn'

  return (
    <li className="default-option-item">
      <button
        type="button"
        className={optionBtnClassName}
        onClick={onSelectOption}
      >
        {text}
      </button>
    </li>
  )
}

export default ButtonOptionItem
