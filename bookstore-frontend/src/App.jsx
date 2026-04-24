import { Route, Routes } from 'react-router-dom'
import './App.css'
import Auth from './pages/Auth'
import AllBooks from './users/pages/AllBooks'
import Viewbook from './users/pages/Viewbook'
import Paymentsuccess from './users/pages/Paymentsuccess'
import Paymenterror from './users/pages/Paymenterror'
import Contact from './users/pages/Contact'
import Careers from './users/pages/Careers'
import Profile from './users/pages/Profile'
import AdminHome from './admin/pages/AdminHome'
import AdminBooks from './admin/pages/AdminBooks'
import AdminCareers from './admin/pages/AdminCareers'
import AdminSettings from './admin/pages/AdminSettings'
import PageNotFound from './pages/PageNotFound'
import Home from './users/pages/Home'

function App() {
 

  return (
    <>
    <Routes>
      {/* user part */}
      <Route path='/' element={<Home/>}/>
      <Route path='/register' element={<Auth register/>}/>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/allbooks' element={<AllBooks/>}/>
      <Route path='/viewbook/:id' element={<Viewbook/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/careers' element={<Careers/>}/>
      <Route path='/profile' element={<Profile/>}/>
      {/* Payement part */}
      <Route path='/payment-success' element={<Paymentsuccess/>}/>
      <Route path='/payment-error' element={<Paymenterror/>}/>
      {/* admin part */}
      <Route path='/admin-home' element={<AdminHome/>}/>
      <Route path='/admin-books' element={<AdminBooks/>}/>
      <Route path='/admin-careers' element={<AdminCareers/>}/>
      <Route path='/admin-settings' element={<AdminSettings/>}/>

      <Route path='*' element={<PageNotFound/>}/>
    </Routes>
    </>
  )
}

export default App
