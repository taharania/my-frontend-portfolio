import React from 'react'
import './projects.css'
import IMG1 from '../../assets/portfolio1.jpg'
import IMG2 from '../../assets/portfolio2.jpg'
import IMG3 from '../../assets/portfolio3.jpg'
import IMG4 from '../../assets/portfolio4.jpg'
import IMG5 from '../../assets/portfolio5.png'
import IMG6 from '../../assets/portfolio6.jpg'

const portfolioData = [
{
  id: 1,
  image: IMG1,
  title: 'portfolio item 1',
  github: 'https://github.com/taharania/task-manager',
  demo: 'https://demo1.com',

},
{
  id: 2,
  image: IMG2,
  title: 'portfolio item 2',
  github: 'https://github.com/project2',
  demo: 'https://demo2.com',

},
{
  id: 3,
  image: IMG3,
  title: 'portfolio item 3',
  github: 'https://github.com/project3',
  demo: 'https://demo3.com',

},
{
  id: 4,
  image: IMG4,
  title: 'portfolio item 4',
  github: 'https://github.com/project4',
  demo: 'https://demo4.com',

},
{
  id: 5,
  image: IMG5,
  title: 'portfolio item 5',
  github: 'https://github.com/project5',
  demo: 'https://demo5.com',

},
{
  id: 6,
  image: IMG6,
  title: 'portfolio item 6',
  github: 'https://github.com/project6',
  demo: 'https://demo6.com',

},


];


function Projects() {
  return (
    <section id='projects' className='projecs'>
     
      <div className='top-section'>
        <h5> what slills i have</h5>
        <h2>My Experience</h2>
      </div>
      <div className='container container-projects'>

     {portfolioData.map(({ id , image , title , github , demo }) => (
      
      <article id={id}  className='portfolio-item'>
          <div className='portfolio-item-img'>
          <img src={image} alt="" />
          </div>
          <h3>{title}</h3>
          <div className='portfolio_item_btns'>
            <a href={github} target='_blank' className='btn'>
              Github 
              </a>
             <a href={demo} target='_blank' className='btn btn-primary'>
              Live demo 
              </a>

          </div>
        </article>
     ))}
        
      </div>
    </section>
  )
}

export default Projects
