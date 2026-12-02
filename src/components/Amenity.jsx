function Amenity({ amenity }) {
  return (
    <li className='col-12 col-sm-6 col-lg-4 d-flex align-items-center gap-2'>
      <span className='text-primary fw-bold' aria-hidden='true'>
        ✓
      </span>
      <span>{amenity.label}</span>
    </li>
  )
}

export default Amenity