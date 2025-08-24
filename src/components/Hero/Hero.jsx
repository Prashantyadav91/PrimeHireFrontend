import { Link } from 'react-router-dom'
import './Hero.css'
import banner from './../../assets/banner.png'

const Hero = () => {
    return (
        <div className='hero'>
            <section className='second-part'>
                <img src={banner} alt="" />
            </section>
            <section className='first-part'>
                <h1>Welcome To,<br /><span>ICOSYS</span> Tech-IT</h1>
                <p className=''>The job company that connects you with the best opportunities in the industry.Our mission is to help professionals like you find their dream job, by providing personalized services and expert guidance every step of the way.</p>
                <Link to='/contact' className='btn'>Contact</Link>
            </section>
            
        </div>
    )
}

export default Hero
