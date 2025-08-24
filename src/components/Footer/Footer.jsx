import React from 'react'
import './Footer.css'
import Logo from '../../assets/logo-3.png'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='footer'>
      <div className='upper-footer'>
        <div className="sections">

        <section className='footer-section1'>
          <img src={Logo} alt="" />
          <p className='title'>Powered by Prashant tech pvt ltd</p>
        </section>

        <div className="footer-sec-container">

        <section className='footer-section2'>
          <h1>Quick Links</h1>
          <Link className='links' to='/about'>About us</Link>
          <Link className='links' to='/contact'>Contact us</Link>
          <Link className='links' to='/service'>Service</Link>
        </section>
        <section className='footer-section3'>
          <h1>Information</h1>
          <Link className='links' to='/'>Privacy Policy</Link>
          <Link className='links' to='/'>Cancellation & Refund Policy</Link>
          <Link className='links' to='/'>Terms & Conditions</Link>
        </section>
        </div>
        <section className='footer-section4'>
          <h1>Get In Touch</h1>
          <pre className='pre'><i class="fa-solid fa-building"></i>  B - 331 ,World Bank Barra,</pre><br />
          <pre className='pre2' >       Kanpur, Uttar Pradesh 208027</pre>
          <pre className='pre'><i class="fa-solid fa-phone"></i>   (+91) 9118623500</pre>
          <pre className='pre'><i class="fa-solid fa-phone"></i>   (+91) 7355907548</pre>
          <pre className='pre'><i class="fa-solid fa-envelope"></i>    yadavshashanksir9@gmail.com</pre>
          <pre className='pre'><i class="fa-solid fa-envelope"></i>    prashant873yadav@gmail.com</pre>
        </section>
        </div>
      </div>

      <div className='lower-footer'>
        Copyright 2025 © Prashant Tech | All Rights Reserved
      </div>
    </div>
  )
}

export default Footer
