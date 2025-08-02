import React from 'react'
import Home from './pages/Home'
import Contact from './pages/Contact'
import About from './pages/About'
import Faq from './pages/Faq'


import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Allcourses from './pages/Allcourses'
import Whylarva from './pages/Whylarva'
import Coursedes from './pages/Coursedes'
import Courserega from './pages/Courserega'
import Courseregb from './pages/Courseregb'
import Courseregc from './pages/Courseregc'
import Carddetail from './pages/Carddetail'
import ScrollToTop from './component/ScrollToTop'

const App = () => {
  return (
    <>
    
    <BrowserRouter>
      <ScrollToTop/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/contact us' element={<Contact/>}/>
      <Route path='/faq' element={<Faq/>}/>
      <Route path='/about us' element={<About/>}/>
      <Route path='/courses' element={<Allcourses/>}/>
      <Route path='/whylarva' element={<Whylarva/>}/>
      <Route path='/course regristration' element={<Coursedes/>}/>
      <Route path='/coursecart' element={<Courserega/>}/>
      <Route path='/coursepayment' element={<Courseregb/>}/>
      <Route path='/coursepaymentdetail' element={<Courseregc/>}/>
      <Route path='/cardpaymentdeyails' element={<Carddetail/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App