import React from 'react'
import ButtonOptionItem from '../ButtonOptionItem'
import ImageOptionItem from '../ImageOptionItem'
import Select from '../Select'
import './index.css'

const Question = ({
  questionDetails,
  questionNumber,
  selectedOptionId,
  onSelectOption,
}) => {
  const {id, questionText, optionsType, options} = questionDetails

  const renderOptions = () => {
    switch (optionsType) {
      case 'DEFAULT':
        return (
          <ul className="options-list-default">
            {options.map(option => (
              <ButtonOptionItem
                key={option.id}
                optionDetails={option}
                isSelected={selectedOptionId === option.id}
                onSelectOption={() => onSelectOption(id, option.id)}
              />
            ))}
          </ul>
        )

      case 'IMAGE':
        return (
          <ul className="options-list-image">
            {options.map(option => (
              <ImageOptionItem
                key={option.id}
                optionDetails={option}
                isSelected={selectedOptionId === option.id}
                onSelectOption={() => onSelectOption(id, option.id)}
              />
            ))}
          </ul>
        )

      case 'SINGLE_SELECT':
      case 'SINGLE SELECT':
        return (
          <Select
            options={options}
            selectedOptionId={selectedOptionId || (options[0] && options[0].id)}
            onChangeOption={optionId => onSelectOption(id, optionId)}
          />
        )

      default:
        return null
    }
  }

  return (
    <div className="question-wrapper">
      <p className="question-number-label">{questionText}</p>
      <hr className="question-divider" />
      <div className="options-container">{renderOptions()}</div>
    </div>
  )
}

export default Question
