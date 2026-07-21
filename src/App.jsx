
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Sell from './pages/Sell'
import Login from './pages/accounts/Login'
import SignUp from './pages/accounts/SignUp'
import RequestPasswordReset from './pages/accounts/RequestPasswordReset'
import AuthCallback from './pages/accounts/AuthCallback'
import ResetPassword from './pages/accounts/ResetPassword'
import NotFound from './pages/not-found/NotFound'
import Profile from './pages/Profile'
import MyListings from './pages/MyListings'
import Settings from './pages/Settings'
import Footer from './components/Footer'
import FullListing from './pages/FullListing'
import { UserProvider } from './common/contexts/UserContext'
import EditListing from './pages/EditListing'
import SellerProfile from './pages/SellerProfile'
import { PrivateRoute, PublicOnlyRoute } from './components/ProtectedRoutes'
import NavLayout from './common/layouts/NavLayout'
function App() {

  return (
    <UserProvider>
    <BrowserRouter>
    <main className="main-content">
    <Routes>
      <Route path="/" element={<NavLayout/>}>
                  <Route index element={<Home/>}></Route>

        <Route element={<PublicOnlyRoute/>}>
          <Route path="login" element={<Login/>}></Route>
          <Route path="signup" element={<SignUp/>}></Route>
          <Route path="forgot-password" element={<RequestPasswordReset/>}></Route>

        </Route>
        <Route element={<PrivateRoute/>}>
          <Route path="sell" element={<Sell/>}></Route>
          <Route path="my-listings" element={<MyListings/>}></Route>
          <Route path="listing/:listingId" element={<FullListing/>}></Route>
          <Route path="edit/:listingId" element={<EditListing/>}></Route>
          <Route path="seller-profile/:userId" element={<SellerProfile/>}></Route>

          <Route path="profile" element={<Profile/>}></Route>
          <Route path="settings" element={<Settings/>}></Route>
          
        </Route>
        
        <Route path='auth/callback' element={<AuthCallback/>}></Route>
        <Route path='auth/reset-password' element={<ResetPassword/>}></Route>
        <Route path='*' element={<NotFound/>}></Route>
      </Route>
      
    </Routes>
    </main>
    </BrowserRouter>
    </UserProvider>
  )
}

export default App
