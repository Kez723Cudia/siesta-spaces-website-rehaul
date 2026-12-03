import { Link, useParams } from 'react-router'
import rooms from '../data/rooms'
import amenities from '../data/amenities'
import Amenity from '../components/Amenity'
import NotFoundScreen from './NotFoundScreen'

function RoomDetailScreen() {
  const { roomId } = useParams()
  const room = rooms.find((item) => item.id === Number(roomId))

  if (!room) {
    return <NotFoundScreen />
  }

  return (
    <div className='container py-5'>
      <Link className='link-secondary' to='/#rooms'>
        ← Back to rooms
      </Link>
      <div className='row g-5 mt-1'>
        <div className='col-12 col-lg-7'>
          <img
            src={room.imageUrl}
            className='img-fluid rounded-4 shadow-sm w-100'
            alt={`${room.name} in ${room.locationName}`}
          />
        </div>
        <div className='col-12 col-lg-5'>
          <span className='badge text-bg-secondary mb-2'>{room.locationName}</span>
          <h1 className='display-5'>{room.name}</h1>
          <p className='lead'>{room.description}</p>
          <ul className='list-unstyled text-body-secondary'>
            <li>Up to {room.maxAdults} adults</li>
            {room.availabilityNote && <li>{room.availabilityNote}</li>}
          </ul>
          <p className='h3'>
            {room.currency} {room.pricePerNight.toLocaleString()}
            <span className='fs-6 text-body-secondary'> / night</span>
          </p>
          <Link className='btn btn-primary btn-lg mt-2' to='/book-a-room'>
            Check availability
          </Link>
        </div>
      </div>
      <h2 className='h4 mt-5 mb-3'>What is in the room</h2>
      <ul className='list-unstyled row g-3'>
        {amenities.map((amenity) => (
          <Amenity key={amenity.id} amenity={amenity} />
        ))}
      </ul>
    </div>
  )
}

export default RoomDetailScreen