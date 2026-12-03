import { Link } from 'react-router'

function Room({ room }) {
  return (
    <div className='card card-hover text-bg-dark border-0 shadow-sm h-100'>
      <img
        src={room.imageUrl}
        className='card-img room-image'
        alt={`${room.name} in ${room.locationName}`}
      />
      <div className='card-img-overlay room-shade d-flex flex-column justify-content-end'>
        <span className='badge text-bg-light align-self-start mb-2'>{room.locationName}</span>
        <h3 className='h4 mb-1'>{room.name}</h3>
        <p className='mb-2'>
          Up to {room.maxAdults} adults · {room.currency} {room.pricePerNight.toLocaleString()} /
          night
        </p>
        <Link
          className='stretched-link text-white fw-semibold text-decoration-none'
          to={`/rooms/${room.id}`}
          aria-label={`View details for ${room.name} in ${room.locationName}`}
        >
          View details →
        </Link>
      </div>
    </div>
  )
}

export default Room