function QuantityStepper({ label, value, onChange, disabled = false, max = 5 }) {
  return (
    <div className='input-group w-auto' role='group' aria-label={`Number of ${label}`}>
      <button
        type='button'
        className='btn btn-outline-primary'
        onClick={() => onChange(value - 1)}
        disabled={disabled || value <= 0}
        aria-label={`Remove one ${label}`}
      >
        −
      </button>
      <span className='input-group-text bg-transparent px-3' aria-live='polite'>
        {value}
      </span>
      <button
        type='button'
        className='btn btn-outline-primary'
        onClick={() => onChange(value + 1)}
        disabled={disabled || value >= max}
        aria-label={`Add one ${label}`}
      >
        +
      </button>
    </div>
  )
}

export default QuantityStepper