import React, { useRef } from 'react';

import './contact.css'
import { MdEmail } from "react-icons/md";
import { BsMessenger } from "react-icons/bs";
import { SiWhatsapp } from "react-icons/si";

import emailjs from '@emailjs/browser';




const ContactData = [
  {
    id: 1,
    icon: <MdEmail /> ,
    title: 'email',
    info: "reacttech@gmail.com",
    link: "mailto:test@gmail.com"


  },
  {
    id: 2,
    icon: <BsMessenger /> ,
    title: 'massenger',
    info: "reacttech@gmail.com",
    link: "http://api.whatsupp.com?phone=201112119676"


  },
  {
    id: 3,
    icon:  <SiWhatsapp />,
    title: 'email',
    info: "reacttech@gmail.com",
    link: "http://m.me/houdareda.99"


  }





]
function Contact() {

const form = useRef();

 const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_palz2hr', 'template_clkl2x8', form.current, 
         'KssGDn7Jv36XM7vY3',
      )
     e.target.reset() 
  };


  return (
   <section className="contact" id="Contact">
    <div className="top-section">
      <h5>get in touch</h5>
      <h2>Contact me</h2>
    </div>
   
   <div className="container contact-container">
    <div className="contact-options">
     {ContactData.map(({ id , icon , title , info , link }) => (
     <article id={id}  className='contact-option'>
      {icon}
      <h4>{title}</h4>
      <h5>{info}</h5>
      <a href={link} target='_blank'>send a massege</a>

     </article>

     ))}
    </div>

    <form ref={form} onSubmit={sendEmail}>
      <input type="text" placeholder='enter full name' name='name' />
      <input type="email"  placeholder='your email' name='email'/>
      <textarea cols={10} placeholder='enter your text' name="message" id=""></textarea>
      <button className='btn btn-primary'>send message</button>
    </form>

   </div>

   </section>
  )
}

export default Contact
