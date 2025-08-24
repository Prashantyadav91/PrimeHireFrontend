import React from 'react'
import Display from './components/Display/Display'
import About from './pages/About/About'

import Contact from './pages/Contact/Contact'
import Navbar from './components/Navbar/Navbar'
import { Routes ,Route } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Service from './pages/Service/Service'
import FAQs from './pages/FAQs/FAQs'


const App = () => {
  return (
    <div>
       <Navbar/>
      <Routes>
        <Route path='/' element={<Display/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/service' element={<Service/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/faqs' element={<FAQs/>}/>
      </Routes>
      <Footer/>
      
    </div>
  )
}

export default App
