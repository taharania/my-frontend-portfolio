import React from 'react'
import './fouter.css'
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";

function Fouter() {
  return (
    <footer>
      <a href="#" className='footer-logo'>taha tech</a>

      <ul className='permalinks'>
       <li><a href="#">Home</a></li>
       <li><a href="#about">About</a></li>
       <li><a href="#skills">Skills</a></li>
       <li><a href="#Service">Service</a></li>
       <li><a href="#projects">Projects</a></li>
       <li><a href="#Contact">Contact</a></li>

      </ul>
      <div className='footer-socials'>
        <a href="" target='_blank'> <FaFacebook /></a>
        <a href="" arget='_blank'><FaInstagramSquare /></a>
        <a href="" arget='_blank'><FaTwitter /></a>
      </div>
      <div className='footer-copyright'>
        <small> &copy; <a href="#">taha tech</a>all reseved rights</small>
      </div>
      
    </footer>
  )
}

export default Fouter
