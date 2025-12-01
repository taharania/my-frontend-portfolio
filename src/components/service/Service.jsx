import React from 'react'
import './service.css'
import { MdDesignServices } from "react-icons/md";
import { IoIosRocket } from "react-icons/io";
import { FaCode } from "react-icons/fa";


function Service() {
  return (
    <section className='services' id='services'>
     <div className='top-section'>
      <h5>what i offer</h5>
      <h2>services</h2>
     </div>
     <div className='container container-services'>
      <article className='card'>
        <MdDesignServices className='icon'/>
        <h3>web design</h3>
        <p className='text-light'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla ratione quidem dignissimos unde autem voluptatibus alias. Delectus accusamus voluptate ratione asperiores similique, veniam qui consequatur quibusdam corrupti nemo et magnam.</p>
        
      </article>
      
      <article className='card'>
        <IoIosRocket className='icon'/>
        <h3>performence</h3>
        <p className='text-light'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Esse, enim culpa. Voluptates consectetur recusandae tenetur, ipsam officiis assumenda atque deserunt, quae nisi cumque ut eligendi quidem suscipit quo repellat qui.</p>
        
      </article>

      <article className='card'>
        <FaCode className='icon'/>
        <h3>clean code</h3>
        <p className='text-light'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Obcaecati in, quibusdam expedita nam accusantium autem sequi eaque molestiae esse atque laudantium reiciendis ut cupiditate quos sunt neque, odio vel rem.</p>
       
      </article>

     </div>
    </section>
  )
}

export default Service
