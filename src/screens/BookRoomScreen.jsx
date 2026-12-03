import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import rooms from '../data/rooms'
import locations from '../data/locations'
import BookingSteps from '../components/BookingSteps'
import BookingBar from '../components/BookingBar'
import BranchFilter from '../components/BranchFilter'
import BookingRoomCard from '../components/BookingRoomCard'
import ReservationSummary from '../components/ReservationSummary'
import MobileTotalBar from '../components/MobileTotalBar'
import { countNights } from '../utilities/formatters'

const initialSearch = { checkIn: '2026-12-11', checkOut: '2026-12-12', adults: 2 }

function BookRoomScreen() {
  const [searchParams] = useSearchParams()
  const requestedRoom = rooms.find((room) => room.id === Number(searchParams.get('room')))

  const [search, setSearch] = useState(initialSearch)
  const [selectedBranch, setSelectedBranch] = useState('all')
  const [quantities, setQuantities] = useState(() =>
    requestedRoom && requestedRoom.isAvailable ? { [requestedRoom.id]: 1 } : {},
  )
  const [isConfirmed, setIsConfirmed] = useState(false)

  const hasDateError = search.checkOut <= search.checkIn
  const nights = countNights(search.checkIn, search.checkOut)

  const visibleRooms =
    selectedBranch === 'all'
      ? rooms
      : rooms.filter((room) => room.locationSlug === selectedBranch)

  const selections = rooms
    .filter((room) => (quantities[room.id] ?? 0) > 0)
    .map((room) => ({ room, quantity: quantities[room.id] }))

  const roomCount = selections.reduce((sum, selection) => sum + selection.quantity, 0)
  const hasRooms = roomCount > 0

  const total = selections.reduce(
    (sum, { room, quantity }) => sum + room.pricePerNight * quantity * nights,
    0,
  )

  let currentStep = 2
  if (hasDateError) {
    currentStep = 1
  } else if (isConfirmed) {
    currentStep = 4
  } else if (hasRooms) {
    currentStep = 3
  }

  function updateSearch(field, value) {
    setSearch((current) => ({ ...current, [field]: value }))
    setIsConfirmed(false)
  }

  function updateQuantity(roomId, quantity) {
    setQuantities((current) => ({ ...current, [roomId]: quantity }))
    setIsConfirmed(false)
  }

  function resetBooking() {
    setQuantities({})
    setIsConfirmed(false)
  }

  return (
    <div className={`container py-5 ${hasRooms && !isConfirmed ? 'mb-5 mb-lg-0' : ''}`}>
      <header className='mb-4'>
        <h1 className='display-4'>Book a room</h1>
        <p className='lead mb-1'>Pick your dates, then choose the rooms that fit your stay.</p>
        <p className='small text-body-secondary mb-0'>
          This is a showcase page. No reservation is made.
        </p>
      </header>

      <BookingSteps currentStep={currentStep} />

      {requestedRoom && (
        <div
          className='alert alert-light border d-flex flex-wrap justify-content-between align-items-center gap-2'
          role='status'
        >
          <span>
            {requestedRoom.isAvailable
              ? `You are booking ${requestedRoom.name} - ${requestedRoom.locationName}. Want something else? Pick another room below.`
              : `${requestedRoom.name} - ${requestedRoom.locationName} is fully booked. Please choose another room below.`}
          </span>
          <Link to={`/rooms/${requestedRoom.id}`}>View room details</Link>
        </div>
      )}

      <BookingBar
        checkIn={search.checkIn}
        checkOut={search.checkOut}
        adults={search.adults}
        hasDateError={hasDateError}
        onChange={updateSearch}
      />

      <div className='row g-4 mt-2'>
        <div className='col-12 col-lg-8'>
          <div className='d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4'>
            <h2 className='h3 mb-0'>Select rooms</h2>
            <BranchFilter
              branches={locations}
              selected={selectedBranch}
              onSelect={setSelectedBranch}
            />
          </div>
          <div className='d-flex flex-column gap-4'>
            {visibleRooms.map((room) => (
              <BookingRoomCard
                key={room.id}
                room={room}
                nights={nights}
                quantity={quantities[room.id] ?? 0}
                isRequested={requestedRoom?.id === room.id}
                onQuantityChange={(quantity) => updateQuantity(room.id, quantity)}
              />
            ))}
          </div>
        </div>
        <div className='col-12 col-lg-4'>
          <ReservationSummary
            checkIn={search.checkIn}
            checkOut={search.checkOut}
            adults={search.adults}
            nights={nights}
            selections={selections}
            total={total}
            canContinue={hasRooms && !hasDateError}
            isConfirmed={isConfirmed}
            onContinue={() => setIsConfirmed(true)}
            onReset={resetBooking}
          />
        </div>
      </div>

      <section className='mt-5 pt-4 border-top'>
        <h2 className='h4'>Before you book</h2>
        <p className='mb-2'>Please read our policies so there are no surprises.</p>
        <ul className='list-unstyled d-flex flex-wrap gap-4 mb-0'>
          <li>
            <Link to='/refund-policy'>Refund Policy</Link>
          </li>
          <li>
            <Link to='/terms-and-conditions'>Terms and Conditions</Link>
          </li>
          <li>
            <Link to='/privacy-policy'>Privacy Policy</Link>
          </li>
        </ul>
      </section>

      {hasRooms && !isConfirmed && <MobileTotalBar roomCount={roomCount} total={total} />}
    </div>
  )
}

export default BookRoomScreen