import './Intro.css'

const Intro = () => {
  return (
    <section id='intro'>
        <div className="left">
            <span className='Hello'>Hello,</span><br /> <br />
            <span><h1>I'm <span className='Shi'>Shivansh </span> <br />Frontend Developer</h1></span> <br />
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ratione deserunt corporis,<br /> quidem temporibus in eius repellat minus reprehenderit dolorem ad iure ducimus suscipit?</p><br />
            <a href="./ShivanshbhattResume.docx"><button> <img src="./images/hireme.png" alt="Hire" /> Resume</button></a>
        </div>
        <div className="right">
            <img src="./images/shivansh.png" alt="user" />
        </div>
        
    </section>
  )
}

export default Intro