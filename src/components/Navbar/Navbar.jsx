import React, { useState } from 'react'
import './Navbar.css'
import Logo from '../../assets/logo-3.png'
import { Link } from 'react-router-dom'
import Menu from '../../assets/menu_icon.png'

const Navbar = () => {
  const [extended, setExtended] = useState(true);

  return (
    <div>
      <div className='nav'>
        {
          extended
            ?
            <div className="togle">
              <img onClick={() => setExtended(prev => !prev)} src={Menu} alt="" />
            </div>
            :
            <div className="togles">
              <img onClick={() => setExtended(prev => !prev)} src={Menu} alt="" />
              <div className="togles-container">
                <Link className='link' to='/'>Home</Link>
                <Link className='link' to='/about'>About</Link>
                <Link className='link' to='/service'>Service</Link>
                <Link className='link' to='/contact'>Contact</Link>
                <Link className='link' to='/faqs'>FAQs</Link>
              </div>
              <div className="togle-logo">
                <img src={Logo} alt="" />
              </div>
            </div>
        }
        <div className="logo">
          <img src={Logo} alt="" />
        </div>
        <div className="list">
          <ul>
            <Link className='links' to='/'>Home</Link>
            <Link className='links' to='/about'>About</Link>
            <Link className='links' to='/service'>Service</Link>
            <Link className='links' to='/contact'>Contact</Link>
            <Link className='links' to='/faqs'>FAQs</Link>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default Navbar
