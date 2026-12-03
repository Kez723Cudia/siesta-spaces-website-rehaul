const adultOptions = [1, 2, 3, 4]

function BookingBar({ checkIn, checkOut, adults, hasDateError, onChange }) {
  return (
    <section className='card border-0 shadow-sm p-3 p-md-4' aria-label='Stay details'>
      <div className='row g-3'>
        <div className='col-12 col-md-4'>
          <label htmlFor='checkIn' className='form-label'>
            Check-in
          </label>
          <input
            id='checkIn'
            type='date'
            className='form-control'
            value={checkIn}
            onChange={(event) => onChange('checkIn', event.target.value)}
          />
        </div>
        <div className='col-12 col-md-4'>
          <label htmlFor='checkOut' className='form-label'>
            Check-out
          </label>
          <input
            id='checkOut'
            type='date'
            className={`form-control ${hasDateError ? 'is-invalid' : ''}`}
            min={checkIn}
            value={checkOut}
            aria-describedby='checkOutHelp'
            onChange={(event) => onChange('checkOut', event.target.value)}
          />
          {hasDateError && (
            <div id='checkOutHelp' className='invalid-feedback'>
              Check-out must be after check-in.
            </div>
          )}
        </div>
        <div className='col-12 col-md-4'>
          <label htmlFor='adults' className='form-label'>
            Adults
          </label>
          <select
            id='adults'
            className='form-select'
            value={adults}
            onChange={(event) => onChange('adults', Number(event.target.value))}
          >
            {adultOptions.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? 'adult' : 'adults'}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  )
}

export default BookingBar