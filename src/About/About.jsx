import './About.css'
import image1 from '../assets/image.png'
const About = () => {
  return (
    <div className='about' id='about'>
      <div className="about-img">
        <img src={image1} alt="" />
      </div>
      <div className="about-info">
        <h1 className='about-head'>About <span>Me</span></h1>
        <p>Front-End Developer.</p>
        <p>I'm a passionate Front-End Developer and a recent graduate with a strong interest in building responsive, user-friendly, and visually appealing web applications. I enjoy turning ideas into interactive designs using HTML, CSS, and JavaScript, and I'm currently expanding my skills by learning Back-End Development with the MERN stack. My goal is to grow into a Full-Stack Developer and create impactful digital solutions that provide great user experiences.</p>
        <a href="#" className='btn-box'>More About Me</a>
      </div>
    </div>
  )
}

export default About
