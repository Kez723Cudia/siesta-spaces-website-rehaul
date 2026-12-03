import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import RoomsSection from '../components/RoomsSection'
import AmenitiesSection from '../components/AmenitiesSection'
import LocationsSection from '../components/LocationsSection'
import TeamSection from '../components/TeamSection'
import TestimonialsSection from '../components/TestimonialsSection'
import CallToAction from '../components/CallToAction'
import HighlightsSection from '../components/HighlightsSection'

function HomeScreen() {
  return (
    <>
      <Hero />
      <HighlightsSection />
      <AboutSection />
      <RoomsSection />
      <AmenitiesSection />
      <LocationsSection />
      <TeamSection />
      <TestimonialsSection />
      <CallToAction />
    </>
  )
}

export default HomeScreen