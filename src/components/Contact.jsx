import { useState } from "react"
import "./Contact.css"


const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const onSubmit = (e) => {
    e.preventDefault();
    console.log(e);
    console.log(`Name:-${e.target[0].value}`);
    console.log(`Email:-${e.target[1].value}`);
    console.log(`Text:-${e.target[2].value}`);
    
    setName("");
    setEmail("");
    setText("");
  }
  return (
    <form onSubmit={onSubmit}>
      <div className="Contact">
        <h1>Contact me</h1><br />
        <p>Please fill out the form below to discuss any wrok oppurtunities.</p><br />
        <input type="text" placeholder="Your Name" value={name} onChange={(e)=>setName(e.target.value)} /><br />
        <input type="text" placeholder="Your Email" value={email} onChange={(e)=>setEmail(e.target.value)} /><br />
        <textarea name="Text" placeholder="Your Message" rows="8" value={text} onChange={(e)=>setText(e.target.text)}></textarea><br />
        <button type="submit">Send</button>
      </div>
    </form>
  )
}

export default Contact;