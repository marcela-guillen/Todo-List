
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import { SesionView } from './views/sesion/SesionView'
import { Navbar } from './components/Navbar'
import { AuthProvider } from './repositories/context/AuthContext'
import { SesionDataProvider } from './repositories/context/SesionContext'
import { HomeView } from './views/home/HomeView'
import { PrivateRoute } from './repositories/privateRoute/PrivateRoute'

function App() {


  return (
    <>
      <AuthProvider>
        <SesionDataProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path='/sesion' element={<SesionView />} />
            <Route path='/' element={<PrivateRoute><HomeView /></PrivateRoute>} />
          </Routes>
        </BrowserRouter>
        </SesionDataProvider>
      </AuthProvider>
    </>
  )
}

export default App
