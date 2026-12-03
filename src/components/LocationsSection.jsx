import SectionTitle from './SectionTitle'
import LocationCard from './LocationCard'
import locations from '../data/locations'

function LocationsSection() {
  return (
    <section className='py-5 bg-body-tertiary' id='locations'>
      <div className='container'>
        <SectionTitle title='Our locations' subtitle='Two branches, one calm feeling.' />
        <div className='row g-4'>
          {locations.map((location) => (
            <div className='col-12 col-md-6' key={location.id}>
              <LocationCard location={location} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LocationsSection