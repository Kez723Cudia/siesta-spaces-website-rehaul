import SectionTitle from './SectionTitle'
import Room from './Room'
import rooms from '../data/rooms'

function RoomsSection() {
  return (
    <section className='py-5 bg-body-tertiary' id ='rooms'>
      <div className='container'>
        <SectionTitle title='Our rooms' subtitle='Simple, calm rooms at both branches.' />
        <div className='row g-4'>
          {rooms.map((room) => (
            <div className='col-12 col-sm-6 col-lg-3' key={room.id}>
              <Room room={room} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RoomsSection