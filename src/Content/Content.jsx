import './Content.css'
import image1 from '../assets/image.png'
 
import { useEffect } from 'react'
const Content = () => {
  useEffect(() => {
    const typed = new Typed(".text", {
      strings: ["A Front-End Developer...", "A MERN Learner...", "A Problem Solver..."],
      typeSpeed: 150,
      backSpeed: 150,
      backDelay: 1000,
      loop: true
    });
    return () => {
      typed.destroy();
    };
  }, [])

  return (
    <div className='content' id='content'>
      <div className="content-text">
        <h3>Hello, It's Me</h3>
        <h1>Sivanesan v</h1>
        <h3>And I'm <span className='text'></span></h3>
        <p>I'm a passionate <strong>Front-End Developer</strong> and a recent graduate, with hands-on experience in
          building responsive and user-friendly web interfaces.
          Currently, I am enhancing my skills by learning <strong>Back-End Development</strong> with the MERN
          stack to become a full-stack developer.</p>
        <div className="content-icon">
          <a href="https://www.linkedin.com/in/sivanesh7/"><i className='bx bxl-linkedin'></i></a>
          <a href="https://www.instagram.com/siva___sivanesh/"><i className='bx bxl-instagram'></i> </a>
          <a href="https://wa.me/8098540641"><i className='bx bxl-whatsapp'></i></a>
          <a href="https://github.com/SivanesanV"><i className='bx bxl-github'></i> </a>
        </div>
        <a href="" className='btn-box'>More About Me</a>
      </div>
      <div className="content-image">
        <img src={image1} alt="" />
      </div>
    </div>
  )
}

export default Content
