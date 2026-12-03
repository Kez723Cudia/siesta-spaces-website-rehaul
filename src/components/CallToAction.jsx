import { Link } from 'react-router'

function CallToAction() {
  return (
    <section className='container py-5'>
      <div className='cta-frame position-relative rounded-5 overflow-hidden text-white d-flex flex-column flex-md-row align-items-md-end justify-content-md-between gap-4 p-4 p-md-5'>
        <img
          src='/images/room-standard-manila.jpg'
          alt='A quiet room at Siesta Spaces'
          className='position-absolute top-0 start-0 w-100 h-100 object-fit-cover'
        />
        <div className='hero-shade position-absolute top-0 start-0 w-100 h-100'></div>
        <h2 className='display-5 position-relative mb-0 col-md-7'>Your calm room is waiting</h2>
        <Link
          className='position-relative btn btn-light btn-lg d-inline-flex align-items-center gap-3 align-self-start'
          to='/book-a-room'
        >
          Check our rooms
          <span className='cta-arrow d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white'>
            →
          </span>
        </Link>
      </div>
      <ul className='list-unstyled d-flex flex-wrap justify-content-center gap-4 text-body-secondary mt-4 mb-0'>
        <li>San Miguel, Manila</li>
        <li>Station 2, Boracay</li>
        <li>Minimalist rooms</li>
        <li>Clear, fair prices</li>
      </ul>
    </section>
  )
}

export default CallToAction