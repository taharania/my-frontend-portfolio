import React from 'react'
import './skills.css'
import CSS from '../../assets/css3.svg'
import Xpressjs from '../../assets/expressjs.svg'
import Figma from '../../assets/figma.svg'
import Javascript from '../../assets/javascript.svg'
import Mongodb from '../../assets/mongodb.svg'
import Nodejs from '../../assets/nodejs.svg'
import ReactJS from '../../assets/react.svg'
import Tailwind from '../../assets/Tailwindcss.svg'

const skillsData = [
  {
    id: 1,
    image: CSS,
    title: 'css',
    disc: 'user interface'

  },
  {
    id: 2,
    image:Javascript,
    title: 'JavaScript',
    disc: 'Interaction'

  },
  {
    id: 3,
    image:  ReactJS,
    title: 'React',
    disc: 'framework'

  },
  {
    id: 4,
    image: Tailwind,
    title: 'Tailwind',
    disc: 'user interface'

  },
  {
    id: 5,
    image: Nodejs,
    title: 'NodeJS',
    disc: 'web server'

  },
  {
    id: 6,
    image: Figma,
    title: 'Figma',
    disc: 'design tool'

  },
  {
    id: 7,
    image: Xpressjs,
    title: 'xpress',
    disc: 'Node framework'

  },
  {
    id: 8,
    image: Mongodb,
    title: 'Mongodb',
    disc: 'Database'

  },
];

function Skills() {


  return (
    <section id='skills' className='skills'> 
      <div className='top-section'>
        <h5> what slills i have</h5>
        <h2>My Experience</h2>
      </div>

    <div className='container container-skills'>
      {skillsData.map(({ id , image , title , disc }) => (

   <article className='card-skills'>
    <div className='card-icon'>
    <img src={image} alt="" />
    </div>
    <div className='content'>
      <h4>{title}</h4>
      <p className='text-light'>{disc}</p>
     </div>
  </article>

      ))}
    
    </div>

    </section>
  )
}

export default Skills
