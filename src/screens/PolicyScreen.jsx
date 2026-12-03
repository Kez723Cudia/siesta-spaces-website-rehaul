import { Link } from 'react-router'
import policies from '../data/policies'
import PolicySection from '../components/PolicySection'
import NotFoundScreen from './NotFoundScreen'

function PolicyScreen({ slug }) {
  const policy = policies.find((item) => item.slug === slug)

  if (!policy) {
    return <NotFoundScreen />
  }

  return (
    <div className='container py-5'>
      <header className='mb-5'>
        <h1 className='display-4'>{policy.title}</h1>
        <p className='text-body-secondary'>Last updated {policy.lastUpdated}</p>
        <p className='lead mb-0'>{policy.introduction}</p>
      </header>

      <div className='row g-5'>
        <nav className='col-12 col-lg-3' aria-label='On this page'>
          <div className='position-sticky toc-sticky'>
            <p className='text-uppercase small fw-semibold text-body-secondary'>On this page</p>
            <ul className='list-unstyled d-flex flex-lg-column flex-wrap gap-2 mb-0'>
              {policy.sections.map((section) => (
                <li key={section.id}>
                  <Link className='text-decoration-none' to={`#section-${section.id}`}>
                    {section.heading}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className='col-12 col-lg-9'>
          {policy.sections.map((section, index) => (
            <PolicySection key={section.id} section={section} number={index + 1} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default PolicyScreen