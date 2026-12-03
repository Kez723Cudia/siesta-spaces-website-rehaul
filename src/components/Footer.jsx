import { Link } from 'react-router'
import footerLinks from '../data/footerLinks'
import socialLinks from '../data/socialLinks'

function Footer() {
  return (
    <footer className='bg-dark text-light py-5'>
      <div className='container'>
        <div className='row g-4'>
          <div className='col-12 col-md-4'>
            <h2 className='h5'>Siesta Spaces</h2>
            <p>A calm place to stay in Manila and Boracay.</p>
          </div>
          {footerLinks.map((group) => (
            <div className='col-6 col-md-3' key={group.id}>
              <h3 className='h6 text-uppercase'>{group.heading}</h3>
              <ul className='list-unstyled'>
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link className='link-light' to={link.path}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className='col-12 col-md-2'>
            <h3 className='h6 text-uppercase'>Follow us</h3>
            <ul className='list-unstyled'>
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a className='link-light' href={social.url} target='_blank' rel='noreferrer'>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <hr />
        <p className='small mb-1'>
          Student rehaul of the Siesta Spaces website. This project contains dummmy data.
        </p>
        <p className='small mb-0'>
          © {new Date().getFullYear()} Student project, not affiliated with Siesta Spaces. Photos
          are free stock images, credited in the{' '}
          <a
            className='link-light'
            href='https://github.com/Kez723Cudia/siesta-spaces-website-rehaul#photo-credits'
            target='_blank'
            rel='noreferrer'
          >
            README
          </a>
          .
        </p>
      </div>
    </footer>
  )
}

export default Footer