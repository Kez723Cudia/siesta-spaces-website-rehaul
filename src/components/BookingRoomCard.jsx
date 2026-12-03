import { useState } from 'react'
import { Link } from 'react-router'
import RoomRates from './RoomRates'
import { formatPrice } from '../utilities/formatters'

function BookingRoomCard({ room, nights, quantity, onQuantityChange, isRequested }) {
  const [isOpen, setIsOpen] = useState(isRequested)
  const ratesId = `rates-${room.id}`

  return (
    <article className={`card overflow-hidden ${isRequested ? 'border-primary border-2' : ''}`}>
      <div className='row g-0'>
        <div className='col-12 col-md-4'>
          <img
            src={room.imageUrl}
            className='w-100 h-100 booking-room-image'
            alt={`${room.name} in ${room.locationName}`}
          />
        </div>
        <div className='col-12 col-md-8'>
          <div className='card-body d-flex flex-column h-100 p-4'>
            <div className='d-flex justify-content-between align-items-start gap-2'>
              <h2 className='h5'>
                {room.name} - {room.locationName}
              </h2>
              <div className='d-flex flex-column align-items-end gap-1'>
                {room.availabilityNote && (
                  <span className='badge rounded-pill text-bg-light border'>
                    {room.availabilityNote}
                  </span>
                )}
                {quantity > 0 && (
                  <span className='badge rounded-pill text-bg-primary'>{quantity} added</span>
                )}
              </div>
            </div>
            <p className='text-body-secondary'>Up to {room.maxAdults} adults</p>
            <div className='d-flex flex-wrap justify-content-between align-items-end gap-3 mt-auto'>
              <Link to={`/rooms/${room.id}`}>More details</Link>
              <div className='text-end'>
                <p className='small text-body-secondary mb-0'>From</p>
                <p className='h4 mb-2'>{formatPrice(room.pricePerNight, room.currency)}</p>
                <button
                  type='button'
                  className='btn btn-outline-primary'
                  aria-expanded={isOpen}
                  aria-controls={ratesId}
                  onClick={() => setIsOpen(!isOpen)}
                >
                  {isOpen ? 'Hide rates' : 'Show rates'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isOpen && (
        <div id={ratesId}>
          <RoomRates
            room={room}
            nights={nights}
            quantity={quantity}
            onQuantityChange={onQuantityChange}
          />
        </div>
      )}
    </article>
  )
}

export default BookingRoomCard