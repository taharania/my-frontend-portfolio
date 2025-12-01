import React from 'react'
import { FaLinkedin } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io5";

function HomeSocial() {
  return (

    <div className='home-social'>
        <a href='#' target='_blank'><FaLinkedin /></a>
        <a href='#' target='_blank'> <FaFacebook /></a>
        <a href='#' target='_blank'><IoLogoYoutube /></a>
      
    </div>
  )
}

export default HomeSocial


