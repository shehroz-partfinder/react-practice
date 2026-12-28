import './App.css'
import MainLayout from './Layouts/MainLayout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import LoginPage from './pages/LoginPage'
import NotFound from './pages/NotFound'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import MembersSignUpPage from './pages/MembersSignUpPage'
import Dashboard from './components/Dashboard'
import Test from './components/Test'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path='/' element={<HomePage />} />
            <Route path='/about-us' element={<AboutPage />} />
          </Route>
          <Route path='/login' element={<LoginPage />} />
          <Route path='/members/signup' element={<MembersSignUpPage />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/test' element={<Test />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter >
    </>
  )
}

export default App
