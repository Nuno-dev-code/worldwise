import { lazy, Suspense } from "react"
import { AuthProvider } from "./contexts/AuthContex.jsx"
import ProtectedRoute from "./pages/ProtectedRoute.jsx"

import { CitiesProvider } from "./contexts/CitiesContext.jsx"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import CityList from "./components/CityList"
import City from "./components/City"
import CountriesList from "./components/CountriesList"
import Form from "./components/Form"
import SpinnerFullPage from "./components/SpinnerFullPage.jsx"

const Homepage = lazy(()=> import('./pages/Homepage'))
const Product = lazy(()=> import('./pages/Product'))
const Login = lazy(()=> import('./pages/Login'))
const Pricing = lazy(()=> import('./pages/Pricing'))
const AppLayout = lazy(()=> import('./pages/AppLayout'))
const PageNotFound = lazy(()=> import('./pages/PageNotFound'))



// import Product from './pages/Product'
// import Pricing from './pages/Pricing'
// import Login from './pages/Login'
// import AppLayout from './pages/AppLayout'
// import Homepage from './pages/Homepage'
// import PageNotFound from './pages/PageNotFound'






function App() {


  return (
    <AuthProvider> 

    <CitiesProvider>

   <BrowserRouter>
   <Suspense fallback={<SpinnerFullPage />}>
   <Routes>
    <Route index element={<Homepage />} />
    <Route path="product" element={<Product />} />
    <Route path="pricing" element={<Pricing />} />
    <Route path="login" element={<Login />} />
    <Route path="app" element={
      <ProtectedRoute> 
      <AppLayout />
      </ProtectedRoute>
      }
    >
      <Route index element={<Navigate replace to="cities"/>} />
      <Route path="cities" element={<CityList />} />
      <Route path='cities/:id' element={<City />} /> 
      <Route path="countries" element={<CountriesList ></CountriesList>} />
      <Route path="form" element={<p><Form /></p>} />
    </Route>  
    <Route path="*" element={<PageNotFound />} />
    
   </Routes>
   </Suspense>
   </BrowserRouter>

    </CitiesProvider>
    
    </AuthProvider>
  )
}

export default App
