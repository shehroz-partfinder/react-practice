import './App.css'
import MainLayout from './Layouts/MainLayout'
import HomePage from './pages/HomePage'
import AdminHomePage from './components/Admin/Pages/HomePage';
import AboutPage from './pages/AboutPage'
import LoginPage from './pages/LoginPage'
import NotFound from './pages/NotFound'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import MembersSignUpPage from './pages/MembersSignUpPage'
import Dashboard from './components/Dashboard'
<<<<<<< HEAD
import Test from './components/Test'
=======
import DashboardLayout from './Admin/Layouts/DashboardLayout'
>>>>>>> upstream/main

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* public routes */}
          <Route element={<MainLayout />}>
            <Route path='/' element={<HomePage />} />
            <Route path='/about-us' element={<AboutPage />} />
          </Route>
          {/* admin routes */}
          <Route element={<DashboardLayout />}>
            <Route path='/admin' element={<AdminHomePage />} />
          </Route>
          {/* common pages  */}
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
