import { useState } from 'react'
import { Link } from 'react-router'
import QuantityStepper from './QuantityStepper'
import { formatPrice } from '../utilities/formatters'

function PersonIcon() {
  return (
    <svg
      width='20'
      height='20'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
      aria-hidden='true'
    >
      <circle cx='12' cy='8' r='4' />
      <path d='M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7' />
    </svg>
  )
}

function RoomRates({ room, nights, quantity, onQuantityChange }) {
  const [showCancellation, setShowCancellation] = useState(false)
  const adultSlots = Array.from({ length: room.maxAdults }, (_, index) => index)
  const roomTitle = `${room.name} - ${room.locationName}`

  return (
    <div className='border-top p-4'>
      <h3 className='h5 mb-3'>Room rates</h3>
      <div className='d-flex flex-wrap justify-content-between align-items-start gap-2'>
        <div>
          <p className='mb-1'>{roomTitle}</p>
          <span className='badge rounded-pill text-bg-secondary'>Room only</span>
        </div>
        <button
          type='button'
          className='btn btn-link p-0'
          aria-expanded={showCancellation}
          onClick={() => setShowCancellation(!showCancellation)}
        >
          Cancellation info
        </button>
      </div>

      {showCancellation && (
        <p className='small bg-body-tertiary rounded-3 p-3 mt-3 mb-0'>
          Sample policy: free cancellation up to 7 days before check-in. Read our{' '}
          <Link to='/refund-policy'>Refund Policy</Link> for details.
        </p>
      )}

      <div className='row g-3 mt-2 align-items-end'>
        <div className='col-12 col-md-4'>
          <p className='small text-body-secondary mb-1'>Capacity</p>
          <div className='d-flex gap-1' role='img' aria-label={`Up to ${room.maxAdults} adults`}>
            {adultSlots.map((slot) => (
              <PersonIcon key={slot} />
            ))}
          </div>
        </div>
        <div className='col-6 col-md-4'>
          <p className='small text-body-secondary mb-1'>
            {nights} {nights === 1 ? 'night' : 'nights'}
          </p>
          <p className='fs-5 mb-0'>{formatPrice(room.pricePerNight * nights, room.currency)}</p>
        </div>
        <div className='col-6 col-md-4'>
          <p className='small text-body-secondary mb-1'>Add rooms</p>
          <QuantityStepper
            label={roomTitle}
            value={quantity}
            onChange={onQuantityChange}
            disabled={!room.isAvailable}
          />
        </div>
      </div>
    </div>
  )
}

export default RoomRates