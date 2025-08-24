import React from 'react'
import Hero from '../Hero/Hero'
import './Display.css'
import banner from '../.././assets/banner.png'
import { Link } from 'react-router-dom'
import Graduated from '../../assets/graduated.webp'
import Opportunity from '../../assets/opportunity.webp'
import Promotion from '../../assets/promotion-1.webp'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'



const Display = () => {
  return (
    <div className='display'>
      <Hero />
      {/* --------------------first-section-------------------- */}

      <section className='first-sec'>
        <h1>Why ICOSYS Tech-IT?</h1>
        <div className="container">
          <p>Finding a job isn’t always easy, and finding the “RIGHT” job is even harder… Wherever you might be in your career, or whichever sector you may be interested in, registering with the right agency to help you with your job search can make all the difference when it comes to finding the right role.With our team of dedicated consultants at the end of the phone, and with over 200 Public Sector clients crying out for good candidates every day, We’re confident we are the right agency for you.</p>
        </div>
        <Link to='/about' className='btn'>Read more <span>-></span> </Link>
      </section>

      {/* --------------------second-section-------------------- */}

      <section className='second-sec'>
        <h1>JOBS WE TRAINED AND PLACED</h1>
        <p className='desc'>With a Decade rich Experience in US Job Market, we excel in placing a jobseeker into the right job and the best organization based on the profile of the candidate.</p>

        <div className="container2">
          <div className="img-container">
            <img src={banner} alt="" />
          </div>
          
          <div className="cards">
            <h2 className='heading'>Roles We Train :-</h2>
            <div className="card">
              <h2>Data Engineer</h2>
              <p className='card-p'>We have placed numerous candidates in top tech companies.</p>
            </div>
            <div className="card">
              <h2>Data Analyst</h2>
              <p className='card-p'>Our training programs have helped many secure roles in data analysis.</p>
            </div>
            <div className="card">
              <h2>Project Management</h2>
              <p className='card-p'>We specialize in preparing candidates for project management positions.</p>
            </div>
            <div className="card c">
              <h2>Business Analyst</h2>
              <p className='card-p'>We specialize in preparing candidates for Business Analyst.</p>
            </div>
            <Link to='/service' className='btn2'>Read more <span>-></span> </Link>
          </div>
          
        </div>

      </section>

      {/* --------------------third-section-------------------- */}

      <section className='third-sec'>
        <div className="sec3-heading">
          <h1>WHO CAN BE ENROLL WITH US?</h1>
          <p>At ICOSYS, We look for three types of candidates</p>
        </div>

        <div className="cards2">
          <div className="sec3-card">
            <img src={Graduated} alt="" />
            <p>Recent Graduates</p>
          </div>
          <div className="sec3-card">
            <img src={Opportunity} alt="" />
            <p>Better Opportunities</p>
          </div>
          <div className="sec3-card">
            <img src={Promotion} alt="" />
            <p>Career Changer</p>
          </div>
        </div>
        <div className="third-sec-container">
          <h2>If you are one of these?</h2>
          <Link to='/service' className='btn link'>Read more <span>-></span> </Link>
        </div>
      </section>
      
    </div>
  )
}

export default Display
