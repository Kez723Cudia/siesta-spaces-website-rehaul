const steps = ['Dates', 'Rooms', 'Review']

const hints = [
  'Check-out must be after check-in.',
  'Choose your rooms. Tap Show rates on a room to add it.',
  'Looks good? Review your reservation, then continue.',
  'All done. This is a showcase, so nothing was booked.',
]

function BookingSteps({ currentStep }) {
  return (
    <div className='mb-4'>
      <ol className='list-unstyled d-flex flex-wrap gap-3 gap-md-4 mb-2'>
        {steps.map((label, index) => {
          const stepNumber = index + 1
          const isDone = stepNumber < currentStep
          const isCurrent = stepNumber === currentStep

          return (
            <li
              key={label}
              className='d-flex align-items-center gap-2'
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span
                className={`badge rounded-pill ${isDone || isCurrent ? 'text-bg-primary' : 'text-bg-light border'}`}
              >
                {isDone ? '✓' : stepNumber}
              </span>
              <span className={isCurrent ? 'fw-semibold' : 'text-body-secondary'}>{label}</span>
            </li>
          )
        })}
      </ol>
      <p className='small text-body-secondary mb-0' role='status'>
        {hints[currentStep - 1]}
      </p>
    </div>
  )
}

export default BookingSteps