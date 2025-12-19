import { useEffect, useState } from 'react'
import './Navbar.css'


const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const handlescroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      }
      else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handlescroll);
    return () => window.removeEventListener("scroll", handlescroll);
  }, []);
  return (

    <nav className="navbar">
      <div className={`inner ${scrolled ? "scrolled" : ""}`}>
        <div className="img">
        <img src="./images/logos.png" alt="Logo"  />
        </div>
        <div className='desktopmenu'>
          <ul>
            <li><a href="#home" >Home</a></li>
            <li><a href="#skills" >Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#client">Client</a></li>
          </ul>  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <a href="#contact"><button className='contact'> Contact me</button></a>
        </div>
        <div className={`hamburger ${menu ? "active" : ""}`}
          onClick={() => setMenu(!menu)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      {/* mobile view */}
      <div className={`mobilemenu ${menu ? "open" : ""}`}>
        <a href="#home" onClick={() => setMenu(false)}>Home</a>
        <a href="#skills" onClick={() => setMenu(false)}>Skills</a>
        <a href="#projects" onClick={() => setMenu(false)}>Projects</a>
        <a href="#client" onClick={() => setMenu(false)}>Client</a>
        <a href="#contact" onClick={() => setMenu(false)}> <button className='contact'> Contact me</button></a>
      </div>

    </nav>
  )
}

export default Navbar;