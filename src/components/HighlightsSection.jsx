import Highlight from './Highlight'
import highlights from '../data/highlights'

function HighlightsSection() {
  return (
    <section className='container overlap-up'>
      <div className='row g-4'>
        {highlights.slice(0, 3).map((highlight, index) => (
          <div className='col-12 col-md-4' key={highlight.id}>
            <Highlight highlight={highlight} number={`0${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default HighlightsSection