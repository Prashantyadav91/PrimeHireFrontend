import React from 'react'
import './About.css'
import Stats from '../../assets/stats.webp'
import Logo from '../../assets/logo-3.png'

const About = () => {
  
  return (
    <>
    <section >
      <div className="title1">
        <h1>About us</h1>
      </div>
      <div className="about-hero">
        <div className="stats-img">
          <img src={Stats} alt="" />
        </div>
        <div className="stats-desc">
          <h1>OUR MOTTO</h1>
          <p>Our motto is to support the international student and benifit them on one hand as they invested their time and money in studing here. On the other hand, if they stay and earn there, this gives positive impact on the Canada/US economy. So, there won't be a skill gap, and Canada/US GDP will be successively boosted too. And we are fortunate enough to see the effect of our actions on the Canada/US GDP as it grew by 5.7 percent in the year 2021.</p>
        </div>
      </div>
    </section>
    <section className='about-sec2'>
      <h1>WHY US</h1>
      <p>Other consultancies don't open all the job opportunities for the international students, and they charge lifelong fees for the international students. Thus taking the large amount of the earnings; whereas these immigrants are left with no options; but to pay this. Icosys Tech-IT open 100% of the job market for the candidates as it place in both C2C and W2 opportunities.</p>
    </section>
    <section className="about-sec3">
      <h1>KEY FEATURES</h1>
      <div className="about-cards">
        <div className="about-card">
          <i class="fa-solid fa-people-robbery"></i>
          <p>We offer you one-on-one training</p>
        </div>
        <div className="about-card">
          <i class="fa-solid fa-arrow-up-right-dots"></i>
          <p>Open the 100% job market for you, Which no other consultancy does</p>
        </div>
        <div className="about-card">
          <i class="fa-solid fa-handshake"></i>
          <p>Personalized recruiter to offer faster services</p>
        </div>
        <div className="about-card">
          <i class="fa-solid fa-laptop"></i>
          <p>Mock interview preparation</p>
        </div>
      </div>

      <div className="about-card2-container">
        <div className="about-cards2">
          <div className="about-card2 ac1 ">
            <img src={Logo} alt="" />
            <h1>Our Vision</h1>
            <p>Our vision is to WOW our customers by providing exceptional staffing solutions and customer managment across geographies in our niches segment of mid to leadership levels</p>
          </div>
          <div className="about-card2 ac2">
            <img src={Logo} alt="" />
            <h1>Our Mission</h1>
            <p>To SIMPLIFY our customers recruitment needs with integrity and transparency. We quality staffing service ethically and with a high degree of efficiency.</p>
          </div>
          <div className="about-card2 ac3">
            <img src={Logo} alt="" />
            <h1>Our Value</h1>
            <p>We envision ourselves being the most recommended recruitment firm in the IT domain & we provide top-tier services to all our clients.</p>
          </div>
          <div className="about-card2 ac4">
            <img src={Logo} alt="" />
            <h1>Our Care</h1>
            <p>We envision ourselves being the most recommended recruitment firm in the IT domain & we provide top-tier services to all our clients.</p>
          </div>
        </div>

      </div>

    </section>
    </>
  )
}

export default About
