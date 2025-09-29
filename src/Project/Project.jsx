import './Project.css'
import image2 from '../assets/image1.webp'
import image3 from '../assets/pic.webp'
import image4 from '../assets/pic2.webp'
import weather from '../assets/weather.webp'
const Project = () => {
    return (
        <div className='dummy'>
            <h1 className='project-head'>Latest <span> Projects</span></h1>
            <div className='project' id='project'>

                <div className="row">
                    <img src={weather} alt="" />
                    <div className="layers">
                        <h5>Weather App (React.js, OpenWeatherMap API)</h5>
                        <p>Built a responsive weather app using React.js that fetches real-time data from OpenWeatherMap API. Displays temperature, humidity, wind speed, and dynamic weather icons with error handling and search functionality.</p>
                    </div>
                    {/* <a href="#"><i className="bx bx-link-external" ></i></a> */}
                </div>
                <div className="row">
                    <img src={image3} alt="" />
                    <div className="layers">
                        <h5>🚗 Smart Car Rental System</h5>
                        <p>The Car Rental System is a MERN stack web application that allows users to browse cars, check availability, and book rentals online while
                            admins can manage cars and reservations through a dedicated dashboard. It demonstrates real-world problem solving with authentication,
                            booking flow, and CRUD operations built using MongoDB, Express.js, React, and Node.js.</p>
                    </div>
                    {/* <a href="#"><i className="bx bx-link-external" ></i></a> */}
                </div>
                <div className="row">
                    <img src={image4} alt="" />
                    <div className="layers">
                        <h5>Tomato - Online Food Delivery Platform</h5>
                        <p>The Tomato Food Delivery App is a MERN-based food ordering platform inspired by popular services like Zomato and Swiggy.
                            It enables users to explore restaurants, view menus, add food items to a cart, and place orders, while admins can add and manage restaurants and dishes.
                            This project highlights e-commerce workflows, authentication, and state management in React.</p>
                    </div>
                    {/* <a href="#"><i className="bx bx-link-external" ></i></a> */}
                </div>
            </div>
        </div>

    )
}

export default Project
