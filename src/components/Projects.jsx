import './projects.css'
import Card from './Card.jsx'

const Projects = () => {
    return (
        <section className='projects'>
            <h1> My Projects </h1><br />
            <div className="car">
                <Card 
                    img={'./images/weather.avif' }
                    h="Weather app"
                    dis="A weather app developed using React that shows real-time weather information for any city. It uses API data to display temperature, humidity, and current conditions."
                    link="#"
                    
                />
                <Card 
                    img={'./images/dice.png' }
                    h="Dice Game" 
                    dis="A Dice Game built using React where users select a number and roll the dice to earn points. Which if you select wrong number your score will be -2."
                    link="https://github.com/shivanshbhatt7/Dice_Game"
                    />
                
                <Card 
                    img={'./images/tic.png' }
                    h="Tic Tak Toe game"
                    dis="An interactive Tic Tac Toe game developed with React featuring real-time turn updates and winner detection."
                    link="#"

                />
            </div>
        </section>
    )
}

export default Projects