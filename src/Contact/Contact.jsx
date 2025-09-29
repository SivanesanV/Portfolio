import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser';
import './Contact.css'


const Contact = () => {

  const form = useRef();

  const [value, setValue] = useState({
    name: "",
    email: "",
    sub: "",
    message: ""
  });
  const handleChange = (e) => {
    const { name, value: inputValue } = e.target;
    setValue((prev) => ({
      ...prev, [name]: inputValue,
    }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm('service_s9x8d6x', 'template_7c2qx8t', form.current, {
        publicKey: 'lpX20Q7CYPJYHJqEm',
      })
      .then(() => {
        alert("Message send")
        setValue({ name: "", email: "", sub: "", message: "" });
      },

      );
  };
  return (
    <div className='contact' id='contact'>
      <div className="contact-left">
        <h1>contact <span>Me</span></h1>
        <h5>Let's Work Together</h5>
        <p>I'm always open to discussing new projects, opportunities, or collaborations.
          Feel free to reach out if you have a question, a project idea, or just want to say hello!</p>
        <div className="contact-list">
          <li> <i className='bx bxs-send '></i>sivanesanv77@gmail.com</li>
          <li> <i className='bx bxs-phone'></i>+91-8098540641</li>
        </div>
        <div className="contact-icon">
          <a href="https://wa.me/8098540641"><i className='bx bxl-whatsapp'></i></a>
          <a href="https://github.com/SivanesanV"><i className='bx bxl-github'></i></a>
          <a href="https://www.instagram.com/siva___sivanesh/"><i className='bx bxl-instagram'></i></a>
          <a href="https://www.linkedin.com/in/sivanesh7/"><i className='bx bxl-linkedin'></i></a>
        </div>

      </div>
      <div className="contact-right">
        <form onSubmit={sendEmail}
          ref={form}>
          <input type="text"
            placeholder='Enter Your Name'
            required
            name='name'
            value={value.name}
            onChange={handleChange} />
          <input type="text"
            placeholder='Enter Your Email' required
            name='email'
            value={value.email}
            onChange={handleChange} />
          <input type="text"
            placeholder='Enter Your sub'
            required
            name='sub'
            value={value.sub}
            onChange={handleChange} />
          <textarea name="message" id="" rows='10' cols='40'
            placeholder='Enter Your Message'
            onChange={handleChange}
            value={value.message}
            required></textarea>
          <input type="submit" className='send' value='send'
          />
        </form>
      </div>
    </div>
  )
}

export default Contact
