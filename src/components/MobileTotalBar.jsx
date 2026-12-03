import { Link } from 'react-router'
import { formatPrice } from '../utilities/formatters'

function MobileTotalBar({ roomCount, total }) {
  return (
    <div className='fixed-bottom bg-body border-top shadow-lg p-3 d-lg-none'>
      <div className='d-flex justify-content-between align-items-center'>
        <div>
          <p className='small text-body-secondary mb-0'>
            {roomCount} {roomCount === 1 ? 'room' : 'rooms'}
          </p>
          <p className='h5 mb-0'>{formatPrice(total)}</p>
        </div>
        <Link className='btn btn-primary' to='#reservation'>
          Review
        </Link>
      </div>
    </div>
  )
}

export default MobileTotalBar