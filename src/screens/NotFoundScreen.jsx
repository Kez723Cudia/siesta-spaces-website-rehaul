import { Link } from 'react-router'

function NotFoundScreen() {
  return (
    <div className='container py-5'>
      <div className='d-flex flex-column align-items-center text-center py-5'>
        <p className='display-1 text-primary mb-0'>404</p>
        <h1 className='h2'>This page could not be found</h1>
        <p className='text-body-secondary mb-4'>
          The address may be wrong, or the page may have moved.  
        </p>
        <div className='d-flex flex-wrap justify-content-center gap-3'>
          <Link className='btn btn-primary' to='/'>
            Back to home
          </Link>
          <Link className='btn btn-outline-primary' to='/book-a-room'>
            Check availability
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundScreen