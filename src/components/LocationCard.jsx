import { Link } from 'react-router'

function LocationCard({ location }) {
  return (
    <div className='card card-hover h-100 border-0 shadow-sm'>
      <img src={location.cardImageUrl} className='card-img-top' alt={`${location.name} area`} />
      <div className='card-body'>
        <h3 className='h4'>{location.name}</h3>
        <p className='text-body-secondary'>{location.tagline}</p>
        <p>{location.description}</p>
        <Link className='stretched-link fw-semibold text-decoration-none' to={`/locations/${location.slug}`}
        aria-label={`Learn more about ${location.name}`}
        >
          Learn more
        </Link>
      </div>
    </div>
  )
}

export default LocationCard