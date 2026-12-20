import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppProvider'
import AuthLayout from './components/layout/AuthLayout'
import MainLayout from './components/layout/MainLayout'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import SteamLink from './pages/SteamLink'
import Descubrir from './pages/Descubrir'

/**
 * Declara árbol de rutas: `/signin`, `/signup` y `/steam-link` bajo `AuthLayout`,
 * `/descubrir` bajo `MainLayout`. Cualquier otra ruta redirige a `/signin`.
 * @returns {JSX.Element}
 */
function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/signin"
            element={
              <AuthLayout>
                <SignIn />
              </AuthLayout>
            }
          />
          <Route
            path="/signup"
            element={
              <AuthLayout>
                <SignUp />
              </AuthLayout>
            }
          />
          <Route
            path="/steam-link"
            element={
              <AuthLayout>
                <SteamLink />
              </AuthLayout>
            }
          />
          <Route
            path="/descubrir"
            element={
              <MainLayout>
                <Descubrir />
              </MainLayout>
            }
          />
          <Route path="/" element={<Navigate to="/signin" replace />} />
          <Route path="*" element={<Navigate to="/signin" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
