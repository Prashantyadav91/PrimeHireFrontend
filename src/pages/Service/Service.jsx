import React from 'react'
import './Service.css'
import banner from '../../assets/banner.png'

const Service = () => {
  return (
    <div>
      <div className="service-title">
        <h1>Our Services</h1>
      </div>
      <div className="service-container">
        <div className="service-cards">
          <div className="service-card card-1">
            <div className="card-img">
              <img src={banner} alt="" />
            </div>
            <div className="content">
              <h1>Career Advisor</h1>
              <p>
                The Assistance of career experts to introduce you to the ICOSYS Process how it works and what are the best ways to get the desired outcome.
              </p>
              <h1>What All You Get at This Level</h1>
              <p>A Personal Career Advisor with Sound Technical Knowledge to understand your requirements and Expectations Quick Resolution of Queries at the Earliest in 24 hrs.</p>
            </div>
          </div>
          <div className="service-card card-2">
            <div className="card-img">
              <img src={banner} alt="" />
            </div>
            <div className="content">
              <h1>Resume Optimization</h1>
              <p>
                Your resume creates the first impact on your interviewer. So our Resume Optimization services team will optimize it in such a way that it meets the perfect US job market standards. Thus your first impression gets the Best!
              </p>
              <h1>What All You Get at This Level</h1>
              <p>An Experienced Resume Building Team Prepared 1000’s Successful Resumes Designs CV that is the choice of the Recruiter.</p>
            </div>
          </div>
          <div className="service-card card-3">
            <div className="card-img">
              <img src={banner} alt="" />
            </div>
            <div className="content">
              <h1>Resume Marketing & Interview Scheduling</h1>
              <p>
                Our Resume Marketing & Interview Scheduling Team will connect with you to understand what your expectations are. They will carry on with comprehensive research on how to assist you to get the best outcomes at the earliest.
              </p>
              <h1>What All You Get at This Level</h1>
              <p>Dedicated Personal Recruiter with Vast Experience in the Recruiting Market Get 25-50 in Technology Profile in a Week.</p>
            </div>
          </div>
          <div className="service-card card-4">
            <div className="card-img">
              <img src={banner} alt="" />
            </div>
            <div className="content">
              <h1>Technical Training & Guidance</h1>
              <p>
                Technical Training & Guidance is designed to strengthen your skill and work-related aspects and make you ready to gain the desired job. We offer complete guidance with a set of activities like resume awareness sessions, webinars, and assessments.
              </p>
              <h1>What All You Get at This Level</h1>
              <ol>
                <li>One-on-One Training</li>
                <li>Resume Awareness session</li>
                <li>Mockup Interview Session</li>
                <li>Industry Experts to Mentor</li>
                <li>Weekly Webinars & Assessments</li>
              </ol>
            </div>
          </div>
          <div className="service-card card-5">
            <div className="card-img">
              <img src={banner} alt="" />
            </div>
            <div className="content">
              <h1>Compliance, Onboarding, And Background Checks</h1>
              <p>
                Once you get a job our experts in this department will assist you with all the required documentation once you get a job. Also, offer convenient background check services as per your requirement.
              </p>
              <h1>What All You Get at This Level</h1>
              <ol>
                <li>Helps in All Documentation Work</li>
                <li>Quick & Easy Onboarding Process</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Service
