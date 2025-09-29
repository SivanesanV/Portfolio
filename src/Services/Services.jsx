import './Services.css'
const Services = () => {
  return (
    <div className='services' id='services'>
      <div className="container">
        <h1 className="sub-title">My <span>Services</span></h1>
        <div className="services-list">
          <div>
            <i className='bx  bx-code' ></i>
            <h2>Web Development</h2>
            <p>I create responsive websites using HTML, CSS, and JavaScript, focusing on clean, maintainable code and visually appealing layouts.
              Every site works seamlessly across devices and browsers, providing a smooth user experience.
              From landing pages to multi-page websites, I bring ideas to life with modern design standards.</p>
            {/* <a href="#" className='read'>Learn More</a> */}
          </div>
          <div>
            <i className='bx  bx-crop'></i>
            <h2>Front-End</h2>
            <p>I specialize in building dynamic and engaging user interfaces with React and other modern frontend frameworks.
              I focus on creating pixel-perfect designs, smooth animations, and intuitive interactions that delight users.
              By combining functionality with aesthetics, I ensure that every web application is not only beautiful but also highly usable and performant.</p>
            {/* <a href="#" className='read'>Learn More</a> */}
          </div>
          <div>
            <i className='bx bx bxs-server service-icon'></i>
            <h2>Back-End </h2>
            <p>I develop robust backend systems and RESTful APIs using Node.js, Express, and MongoDB to support scalable web applications.
              I integrate front-end and back-end seamlessly to deliver complete full-stack solutions tailored to client needs.
              I prioritize security, performance, and maintainability, ensuring your application is reliable and future-ready.</p>
            {/* <a href="#" className='read'>Learn More</a> */}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Services
