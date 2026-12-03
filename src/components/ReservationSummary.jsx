import { Link } from 'react-router'
import { formatDate, formatPrice } from '../utilities/formatters'

function ReservationSummary({
  checkIn,
  checkOut,
  adults,
  nights,
  selections,
  total,
  canContinue,
  isConfirmed,
  onContinue,
  onReset,
}) {
  const roomCount = selections.reduce((sum, selection) => sum + selection.quantity, 0)
  const hasRooms = roomCount > 0

  return (
    <aside id='reservation' className='card bg-body-tertiary border-0 booking-summary'>
      <div className='card-body p-4'>
        <h2 className='h4 mb-3'>Your reservation</h2>
        <p className='mb-1'>Check-in: {formatDate(checkIn)}</p>
        <p className='mb-3'>Check-out: {formatDate(checkOut)}</p>
        <hr />
        <p className='small mb-3'>
          {roomCount} {roomCount === 1 ? 'room' : 'rooms'}, {adults}{' '}
          {adults === 1 ? 'adult' : 'adults'}, {nights} {nights === 1 ? 'night' : 'nights'}
        </p>
        <hr />
        {hasRooms ? (
          <ul className='list-unstyled mb-3'>
            {selections.map(({ room, quantity }) => (
              <li key={room.id} className='d-flex justify-content-between gap-3 mb-2'>
                <span>
                  {quantity} × {room.name} - {room.locationName}
                </span>
                <span>{formatPrice(room.pricePerNight * quantity * nights, room.currency)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className='mb-3'>Please add rooms</p>
        )}
        <hr />
        <label htmlFor='promoCode' className='form-label'>
          Add promo code
        </label>
        <div className='input-group mb-3'>
          <input id='promoCode' type='text' className='form-control' placeholder='Enter code' />
          <button type='button' className='btn btn-outline-primary'>
            Apply
          </button>
        </div>
        <hr />
        <div className='d-flex justify-content-between align-items-center mb-3'>
          <span className='h5 mb-0'>Total</span>
          <span className='h4 mb-0'>{formatPrice(total)}</span>
        </div>
        {isConfirmed ? (
          <div className='bg-body rounded-3 p-3 small' role='status'>
            <p className='fw-semibold mb-1'>Thank you for your interest!</p>
            <p className='mb-3'>This is a showcase, so no reservation was made.</p>
            <div className='d-flex flex-wrap gap-2'>
              <button type='button' className='btn btn-outline-primary btn-sm' onClick={onReset}>
                Start over
              </button>
              <Link className='btn btn-primary btn-sm' to='/'>
                Back to home
              </Link>
            </div>
          </div>
        ) : (
          <button
            type='button'
            className='btn btn-primary w-100'
            disabled={!canContinue}
            onClick={onContinue}
          >
            Continue
          </button>
        )}
        <p className='small text-body-secondary mt-3 mb-0'>
          Showcase only. No reservation is made.
        </p>
      </div>
    </aside>
  )
}

export default ReservationSummary