import React from 'react'
import './about.css'
import  IMageaME from '../../assets/me-about.jpg'
import { FaAward } from "react-icons/fa6";
import { FiUser } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";


function About() {
  return (
    <section className='about' id='About'>
      <div className='top-section'>
        <h5> Go to know</h5>
        <h2>About</h2>
      </div>

      <div className='container about-container'>
       
        <div className='about-me'>
          <div className='about-me-image'>
            <img src={IMageaME} alt="" />
          </div>
          </div>

          <div className='about-content'>
            <div className='about-cards'>

              <div className='about-card'>
                <FaAward className='about-icon' />
                <h5>Experience</h5>
                <small>+3 years of working</small>
              </div>
              <div className='about-card'>
                <FiUser className='about-icon' />
                <h5>Clients</h5>
                <small>+200 worldwide</small>
              </div>
              <div className='about-card'>
                <VscFolderLibrary  className='about-icon' />
                <h5>Projects</h5>
                <small>80 comlated</small>
              </div>

            </div>

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt cumque, perferendis quisquam quae exercitationem magnam nisi a accusantium veritatis porro quasi facere ea ullam ipsam, ab quod culpa ratione ad!</p>
            <a href="#contact" className='btn btn-primary'>lets talk</a>
          </div>
        

      </div>

    </section>
  )
}

export default About
