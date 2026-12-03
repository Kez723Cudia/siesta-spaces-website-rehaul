import SectionTitle from './SectionTitle'
import Amenity from './Amenity'
import amenities from '../data/amenities'

function AmenitiesSection() {
  return (
    <section className='py-5'>
      <div className='container'>
        <SectionTitle
          title='Everything you need'
          subtitle='Every room comes with comfort built in.'
        />
        <ul className='list-unstyled row g-3'>
          {amenities.map((amenity) => (
            <Amenity key={amenity.id} amenity={amenity} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default AmenitiesSection