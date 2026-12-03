import locations from '../data/locations'
import rooms from '../data/rooms'
import Gallery from '../components/Gallery'
import Room from '../components/Room'
import MapCard from '../components/MapCard'
import ContactForm from '../components/ContactForm'
import AmenitiesSection from '../components/AmenitiesSection'
import SectionTitle from '../components/SectionTitle'
import NotFoundScreen from './NotFoundScreen'

function LocationScreen({ slug }) {
  const location = locations.find((item) => item.slug === slug)

  if (!location) {
    return <NotFoundScreen />
  }

  const branchRooms = rooms.filter((room) => room.locationSlug === slug)

  return (
    <>
      <section className='container pt-4 pb-5'>
        <p className='text-uppercase small text-body-secondary mb-1'>{location.tagline}</p>
        <h1 className='display-4'>{location.name}</h1>
        <p className='lead mb-4'>{location.address}</p>
        <Gallery images={location.galleryImages} name={location.name} />
      </section>

      <section className='container pb-5'>
        <div className='row g-5'>
          <div className='col-12 col-lg-6'>
            <h2 className='h3'>About this branch</h2>
            <p>{location.description}</p>
            <h2 className='h3 mt-4'>Around the neighborhood</h2>
            <p>{location.neighborhood}</p>
          </div>
          <div className='col-12 col-lg-6'>
            <h2 className='h3'>How to get here</h2>
            <ol className='ps-3'>
              {location.directions.map((step) => (
                <li key={step} className='mb-2'>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className='py-5 bg-body-tertiary'>
        <div className='container'>
          <SectionTitle title='Rooms at this branch' />
          <div className='row g-4'>
            {branchRooms.map((room) => (
              <div className='col-12 col-md-6' key={room.id}>
                <Room room={room} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <AmenitiesSection />

      <section className='py-5 bg-body-tertiary'>
        <div className='container'>
          <SectionTitle
            title='Find us and say hello'
            subtitle='The form below is a visual sample only.'
          />
          <div className='row g-4'>
            <div className='col-12 col-lg-5 d-flex flex-column gap-3'>
              <MapCard address={location.address} mapLink={location.mapLink} />
              <ul className='list-unstyled mb-0'>
                <li>Phone: {location.phone}</li>
                <li>Email: {location.email}</li>
              </ul>
            </div>
            <div className='col-12 col-lg-7'>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default LocationScreen