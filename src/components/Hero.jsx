import { Link } from 'react-router'

function Hero() {
  return (
    <section className='container pt-3 pb-4'>
      <div className='hero-frame position-relative rounded-5 overflow-hidden text-white d-flex align-items-end'>
        <img
          src='/images/hero-bedroom.jpg'
          alt='A calm, minimalist bedroom at Siesta Spaces'
          className='position-absolute top-0 start-0 w-100 h-100 object-fit-cover'
        />
        <div className='hero-shade position-absolute top-0 start-0 w-100 h-100'></div>
        <div className='position-relative p-4 p-md-5 pb-5 col-lg-7'>
          <p className='text-uppercase small mb-2'>Minimalist hostel stays</p>
          <h1 className='display-3'>Rest easy in Manila and Boracay</h1>
          <p className='lead mb-4'>
            Minimalist rooms, fair prices, and a welcoming space to unwind.
          </p>
          <div className='d-flex flex-wrap gap-3'>
            <Link className='btn btn-light btn-lg' to='/book-a-room'>
              Check availability
            </Link>
            <Link className='btn btn-outline-light btn-lg' to='/#rooms'>
              View rooms
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero