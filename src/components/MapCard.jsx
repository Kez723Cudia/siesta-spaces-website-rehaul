function MapCard({ address, mapLink }) {
  return (
    <div className='card border-0 bg-body-tertiary flex-grow-1'>
      <div className='card-body d-flex flex-column justify-content-center align-items-center text-center p-5'>
        <p className='h5'>{address}</p>
        <a className='btn btn-outline-primary mt-3' href={mapLink} target='_blank' rel='noreferrer'>
          Open in Google Maps
        </a>
      </div>
    </div>
  )
}

export default MapCard