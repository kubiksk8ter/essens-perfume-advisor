type OptionCardProps = {
  name: string
  value: string
  label: string
  checked: boolean
  onChange: (value: string) => void
}

function OptionCard({ name, value, label, checked, onChange }: OptionCardProps) {
  return (
    <label>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <span className="option">{label}</span>
    </label>
  )
}

export default OptionCard
