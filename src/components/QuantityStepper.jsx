import { Minus, Plus } from './Icons'

export default function QuantityStepper({ value, onChange, min = 1, max = 1, label = 'Quantity', compact = false }) {
  return (
    <div className="stepper" data-compact={compact || undefined}>
      <button
        type="button"
        className="stepper__btn"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        <Minus />
      </button>
      <span className="stepper__value" aria-live="polite" aria-label={`${label}: ${value}`}>
        {String(value).padStart(2, '0')}
      </span>
      <button
        type="button"
        className="stepper__btn"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <Plus />
      </button>
    </div>
  )
}
