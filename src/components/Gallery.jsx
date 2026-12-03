function Gallery({ images, name }) {
  const [mainImage, ...otherImages] = images

  return (
    <div className='row g-3'>
      <div className='col-12 col-lg-8'>
        <img
          src={mainImage}
          className='img-fluid rounded-4 w-100 gallery-main'
          alt={`${name} main view`}
        />
      </div>
      <div className='col-12 col-lg-4 d-flex flex-row flex-lg-column gap-3'>
        {otherImages.map((image, index) => (
          <img
            key={image}
            src={image}
            className='img-fluid rounded-4 w-100 gallery-thumb'
            alt={`${name} view ${index + 2}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Gallery