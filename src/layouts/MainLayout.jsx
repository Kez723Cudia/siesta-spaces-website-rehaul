import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollManager from '../components/ScrollManager'

function MainLayout() {
  return (
    <div className='d-flex flex-column min-vh-100'>
      <ScrollManager />
      <Navbar />
      <main className='flex-grow-1'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout