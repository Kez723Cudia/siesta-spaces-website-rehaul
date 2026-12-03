import SectionTitle from './SectionTitle'

function AboutSection() {
  return (
    <section className='py-5' id='about'>
      <div className='container'>
        <SectionTitle title='About Siesta Spaces' subtitle='A calm way to travel.' />
        <div className='row align-items-center g-5'>
          <div className='col-12 col-lg-5 text-center text-lg-start'>
            <p className='display-1 fw-bold text-primary mb-0'>Siesta Spaces</p>
          </div>
          <div className='col-12 col-lg-7'>
            <p>
              Siesta Spaces began in San Miguel, Manila, as a hostel built around one idea: less is
              more. Every room is simple, calm, and carefully put together, so guests can rest
              without distractions.
            </p>
            <p>
              The same approach followed us to Boracay, where the rooms are fairly priced,
              thoughtfully designed, and a short walk from the beach.
            </p>
            <div className='row g-3 mt-2'>
              <div className='col-12 col-md-6'>
                <div className='card h-100 border-0 bg-body-tertiary'>
                  <div className='card-body'>
                    <h3 className='h5'>Our mission</h3>
                    <p className='mb-0'>
                      To offer a welcoming, sustainable space where comfort and community come
                      together for guests from everywhere.
                    </p>
                  </div>
                </div>
              </div>
              <div className='col-12 col-md-6'>
                <div className='card h-100 border-0 bg-body-tertiary'>
                  <div className='card-body'>
                    <h3 className='h5'>Our vision</h3>
                    <p className='mb-0'>To become the face of Philippine tourism.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection