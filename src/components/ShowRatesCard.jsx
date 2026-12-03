import { Link } from 'react-router'
import { formatPrice } from '../utilities/formatters'

function ShowRatesCard({ room }) {
  return (
    <div className='card shadow'>
      <div className='card-body p-4'>
        <div className='d-flex justify-content-between align-items-center mb-2'>
          <p className='text-uppercase small fw-semibold text-body-secondary mb-0'>Rate</p>
          <span
            className={`badge rounded-pill ${room.isAvailable ? 'text-bg-primary' : 'text-bg-secondary'}`}
          >
            {room.isAvailable ? 'Available' : 'Fully booked'}
          </span>
        </div>
        <p className='display-5 fw-semibold mb-0'>
          {formatPrice(room.pricePerNight, room.currency)}
        </p>
        <p className='text-body-secondary'>per night, up to {room.maxAdults} adults</p>
        <p className='small'>{room.availabilityNote}</p>
        {room.isAvailable ? (
          <Link className='btn btn-primary w-100' to={`/book-a-room?room=${room.id}`}>
            Book this room
          </Link>
        ) : (
          <Link className='btn btn-outline-primary w-100' to='/book-a-room'>
            See other rooms
          </Link>
        )}
        <p className='small text-body-secondary mt-3 mb-0'>
          Showcase rates only. No booking is made.
        </p>
      </div>
    </div>
  )
}

export default ShowRatesCard