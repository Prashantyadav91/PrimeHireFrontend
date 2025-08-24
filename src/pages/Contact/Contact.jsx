import React, { useState } from 'react'
import './Contact.css'
import axios from 'axios'

const Contact = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [number, setNumber] = useState('')
  const [message, setMessage] = useState('')


  const handleSubmit = async () => {
    
    try {
      const res = await axios.post('http://localhost:5000/api/contact/add', { name,email, number, message })
      .then((res)=>{
        alert(res.data.message) // Display the response message from the backend
      })
     
    } catch (error) {
      alert('Something wents wrong')
    }
  }


  return (
    <div className='contact'>
      <div className="contact-title">
        <h1>Contact Us</h1>
      </div>

      <div className="contact-container">
        <div className="details">
          <h1>Get In Touch</h1>
          <hr />
          <pre className='pre'><i class="fa-solid fa-building"></i>  B - 331 ,World Bank Barra,</pre><br />
          <pre className='alone' >     Kanpur, Uttar Pradesh 208027</pre>
          <pre className='pre'><i class="fa-solid fa-phone"></i>   (+91) 9118623500</pre>
          <pre className='pre'><i class="fa-solid fa-phone"></i>   (+91) 7355907548</pre>
          <pre className='pre'><i class="fa-solid fa-envelope"></i>    yadavshashanksir9@gmail.com</pre>
          <pre className='pre'><i class="fa-solid fa-envelope"></i>    prashant873yadav@gmail.com</pre>
        </div>
        <div className="form-container">
          <h1>Enquiry/Complaint </h1>
          <hr />

          <form className='form' >

            <label htmlFor="name">Your Name</label>
            <input onChange={(e) => setName(e.target.value)} type="text" name="name" id="" placeholder='Name...' />

            <label htmlFor="email">Your Email</label>
            <input onChange={(e) => setEmail(e.target.value)} type="email" name="email" id="" placeholder='Email...' />

            <label htmlFor="number">Contact No.</label>
            <input onChange={(e) => setNumber(e.target.value)} type="text" name="number" id="" placeholder='Contact...' />

            <label htmlFor="message">Your Message</label>
            <textarea onChange={(e) => setMessage(e.target.value)} name="message" id="" cols="100" rows="6" placeholder='Type here..'></textarea>

            <button onClick={handleSubmit} className='contact-btn' type="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
