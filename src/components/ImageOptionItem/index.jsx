import React from 'react'
import './index.css'

const ImageOptionItem = ({optionDetails, isSelected, onSelectOption}) => {
  const {text, imageUrl} = optionDetails
  const cardClassName = isSelected
    ? 'image-option-card selected-image-option'
    : 'image-option-card'

  return (
    <li className="image-option-item">
      <button type="button" className={cardClassName} onClick={onSelectOption}>
        <img src={imageUrl} alt={text} className="option-image" />
      </button>
    </li>
  )
}

export default ImageOptionItem
