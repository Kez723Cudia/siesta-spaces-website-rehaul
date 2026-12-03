function Highlight({ highlight, number }) {
  return (
    <div className='card card-hover h-100 border-0 shadow-sm'>
      <div className='card-body p-4'>
        <p className='text-primary fw-bold mb-2'>{number}</p>
        <h3 className='h5'>{highlight.title}</h3>
        <p className='text-body-secondary mb-0'>{highlight.description}</p>
      </div>
    </div>
  )
}

export default Highlight