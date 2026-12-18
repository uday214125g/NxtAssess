import './index.css'

const ButtonOptionItem = ({optionDetails, isSelected, onSelectOption}) => {
  const {id, text} = optionDetails
  return (
    <li className="option-li">
      <button
        type="button"
        className={`default-option-btn ${isSelected ? 'selected-option' : ''}`}
        onClick={() => onSelectOption(id)}
      >
        {text}
      </button>
    </li>
  )
}

export default ButtonOptionItem