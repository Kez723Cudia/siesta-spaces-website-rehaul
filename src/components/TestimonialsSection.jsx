import SectionTitle from './SectionTitle'
import Testimonial from './Testimonial'
import testimonials from '../data/testimonials'

function TestimonialsSection() {
  return (
    <section className='py-5 bg-body-tertiary'>
      <div className='container'>
        <SectionTitle title='What guests say' subtitle='Sample reviews (dummy data).' />
        <div className='row g-4'>
          {testimonials.map((testimonial) => (
            <div className='col-12 col-md-4' key={testimonial.id}>
              <Testimonial testimonial={testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection