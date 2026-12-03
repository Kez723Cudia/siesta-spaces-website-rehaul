function Testimonial({ testimonial }) {
  return (
    <figure className='card h-100 border-0 shadow-sm p-4 mb-0'>
      <div
        className='text-warning mb-2'
        role='img'
        aria-label={`${testimonial.rating} out of 5 stars`}
      >
        {'★'.repeat(testimonial.rating)}
      </div>
      <blockquote className='mb-3'>
        <p className='mb-0'>{testimonial.comment}</p>
      </blockquote>
      <figcaption className='text-body-secondary'>
        {testimonial.guestName}, {testimonial.country}
      </figcaption>
    </figure>
  )
}

export default Testimonial