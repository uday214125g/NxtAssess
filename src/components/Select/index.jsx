import './index.css'

const SelectOption = ({options, selectedOptionId, onSelectOption}) => (
  <div className="select-container">
    <select
      className="custom-select"
      value={selectedOptionId || (options[0] && options[0].id)}
      onChange={e => onSelectOption(e.target.value)}
    >
      {options.map(option => (
        <option key={option.id} value={option.id}>
          {option.text}
        </option>
      ))}
    </select>
  </div>
)

export default SelectOption