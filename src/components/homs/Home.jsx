import React from 'react'
import './home.css'
import me from '../../assets/me.png'
import cv from '../../assets/cv.pdf'
import  HomeSocial from './HomeSocial'

function Home() {
  
  return (
  <div className='home'> 

     <div className="container home-container">
      <h4>hello im </h4>
      <h1>taha ben bensaoud</h1>
      <h4 className="text-light">frontend dveloper</h4>
      
       <div className="btns">
        <a href={cv} className='btn' download>Download cv</a>
        <a href="#" className='btn btn-primary'>lets talk</a>
       </div>
      <div className="me">
        <img src={me} alt="" />
       
      </div>   
       <HomeSocial />
        <a href='#about' className='scroll-down'> scroll down</a>
      </div> 
      
  </div>
  )
}

export default Home
