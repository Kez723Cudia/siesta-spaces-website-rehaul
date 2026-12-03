import { Routes, Route } from 'react-router'
import MainLayout from './layouts/MainLayout'
import HomeScreen from './screens/HomeScreen'
import BookRoomScreen from './screens/BookRoomScreen'
import LocationScreen from './screens/LocationScreen'
import PolicyScreen from './screens/PolicyScreen'
import NotFoundScreen from './screens/NotFoundScreen'
import RoomDetailScreen from './screens/RoomDetailScreen'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path='/' element={<HomeScreen />} />
        <Route path='/book-a-room' element={<BookRoomScreen />} />
        <Route path='/locations/boracay' element={<LocationScreen slug='boracay' />} />
        <Route path='/locations/manila' element={<LocationScreen slug='manila' />} />
        <Route path='/privacy-policy' element={<PolicyScreen slug='privacy-policy' />} />
        <Route path='/refund-policy' element={<PolicyScreen slug='refund-policy' />} />
        <Route
          path='/terms-and-conditions'
          element={<PolicyScreen slug='terms-and-conditions' />}
        />
        <Route path='/rooms/:roomId' element={<RoomDetailScreen />} />
        <Route path='*' element={<NotFoundScreen />} />
      </Route>
    </Routes>
  )
}

export default App