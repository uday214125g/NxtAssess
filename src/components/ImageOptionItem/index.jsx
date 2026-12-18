import './index.css'

const ImageOptionItem = ({optionDetails, isSelected, onSelectOption}) => {
  const {id, text, imageUrl} = optionDetails
  return (
    <li className="image-option-li">
      <button
        type="button"
        className={`image-btn ${isSelected ? 'selected-image' : ''}`}
        onClick={() => onSelectOption(id)}
      >
        <img src={imageUrl} alt={text} className="option-image" />
      </button>
    </li>
  )
}

export default ImageOptionItem