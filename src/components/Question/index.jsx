import ButtonOptionItem from '../ButtonOptionItem'
import ImageOptionItem from '../ImageOptionItem'
import SelectOption from '../Select'
import './index.css'

const Question = ({questionDetails, selectedOptionId, onSelectOption, questionNumber}) => {
  const {questionText, optionsType, options} = questionDetails

  const renderOptions = () => {
    switch (optionsType) {
      case 'IMAGE':
        return (
          <ul className="image-options-list">
            {options.map(option => (
              <ImageOptionItem
                key={option.id}
                optionDetails={option}
                isSelected={selectedOptionId === option.id}
                onSelectOption={onSelectOption}
              />
            ))}
          </ul>
        )
      case 'SINGLE_SELECT':
        return (
          <SelectOption
            options={options}
            selectedOptionId={selectedOptionId}
            onSelectOption={onSelectOption}
          />
        )
      case 'DEFAULT':
      default:
        return (
          <ul className="default-options-list">
            {options.map(option => (
              <ButtonOptionItem
                key={option.id}
                optionDetails={option}
                isSelected={selectedOptionId === option.id}
                onSelectOption={onSelectOption}
              />
            ))}
          </ul>
        )
    }
  }

  return (
    <div className="question-item-card">
      <h2 className="question-text">
        {questionNumber}. {questionText}
      </h2>
      <hr className="divider" />
      {renderOptions()}
    </div>
  )
}

export default Question