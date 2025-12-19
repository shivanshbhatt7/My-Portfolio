import './Card.css'
const Card = (props) => {
  return (
    <div className="cards">
        <div className="pic">
            <img src={props.img} alt="img" />
        </div>
        <div className="blog">
            <h2>{props.h}</h2>
            <p>{props.dis}</p>
            <br />
        <a href={props.link}><button>source code</button></a>
        </div>
    </div>
  )
}

export default Card