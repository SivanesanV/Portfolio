import { useState } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'


const Navabar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className='header'>
            <div className='navbar'>
                <div className="nav-left">
                    <a href="#"><h3>Portfolio</h3></a>
                </div>
                <div className="nav-right">
                    <a href="#">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills-section">Skill</a>
                    <a href="#project">Projects</a>
                    <a href="#contact">Contact</a>
                </div>
                {/* Menu when width is 700px */}
                <div className="navbar-over">
                    <span className="menu" onClick={() => setMenuOpen(!menuOpen)}><i className='bx bx-menu' ></i> </span>
                    {menuOpen && (
                        <div className="nav-over">
                            <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
                            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                            <a href="#skills-section" onClick={() => setMenuOpen(false)}>Skill</a>
                            <a href="#project" onClick={() => setMenuOpen(false)}>Projects</a>
                            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                        </div>)}

                </div>


            </div>
        </header>

    )
}

export default Navabar
