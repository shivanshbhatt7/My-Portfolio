import React from 'react'
import './Skills.css'

const Skills = () => {
    return (
        <section className='Skills'>
            <span className='skillTitle'><h1>What I do</h1></span><br />
            <span className='skillDesc'> "Hello! I am a software developer who lives on the boundary between design and engineering. Technically, I am a MERN Stack Developer, but I identify most as a Frontend Specialist.</span>
            <div className="skillbars">
                <div className="skillbar">
                    <img src="./images/ui-design.png" />
                    <div >
                        <h2>UI/UX design</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    </div>
                </div>
                <div className="skillbar">
                    <img src="./images/website-design.png" />
                    <div>
                        <h2>Website Design</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, error.</p>
                    </div>
                </div>
                <div className="skillbar">
                    <img src="./images/app-design.png" />
                    <div>
                        <h2>App Design</h2>
                        <p>Lorem ipsum, dolcitationem quaerat voluptate deleniti dolorum, provident tempora. Suscipit inventore rem nisi.</p>
                    </div></div>
            </div>
        </section>
    )
}

export default Skills