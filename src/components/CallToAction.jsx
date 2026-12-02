import { Link } from 'react-router'

function CallToAction() {
  return (
    <section className='py-5 bg-primary text-white text-center'>
      <div className='container'>
        <h2 className='display-6'>Ready for a calm stay?</h2>
        <p className='lead mb-4'>Check availability for your dates in Manila or Boracay.</p>
        <Link className='btn btn-light btn-lg' to='/book-a-room'>
          Check availability
        </Link>
      </div>
    </section>
  )
}

export default CallToAction