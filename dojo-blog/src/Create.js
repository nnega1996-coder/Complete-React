import { useState } from "react";
import { useHistory } from "react-router-dom";


const Dig = () => {
  const [First, setFirst] = useState('');
  const [Last, setLast] = useState('');
  const [Phone, setPhone] = useState('Nathan');
  const [body, setbody] = useState('Nathan');
  const history = useHistory();

  const handleSubmit = (e) => {
    e.preventDefault();
    const blog = { First, Last, Phone, body};

    fetch('http://localhost:8000/blogs/', {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog)
    }).then(() => {
      // history.go(-1);
      history.push('/');
    })
  }

  return (
    <div className="create">
      <h1 className="jo">What's Your Sentiment?</h1>
      <br></br>
      <form onSubmit={handleSubmit}>
        <label><h6>First Name:</h6></label> 
            <input
          type="text" 
          required 
          value={First}
          onChange={(e) => setFirst(e.target.value)}/>
        <label><h6>Last Name:</h6></label> 
            <input 
          type="text" 
          required 
          value={Last}
          onChange={(e) => setLast(e.target.value)}/>
<label><h6>Phone number:</h6></label> 
            <input style={{
              color: 'black',
            }}
          type="text" 
          required 
          value={Phone}
          onChange={(e) => setPhone(e.target.value)}/>

        <br></br>
    
        <label><h1 style={{color:'yellow',}}>Comment:</h1></label>
        <textarea 
          type="text" 
          required 
          value={body}
          onChange={(e) => setbody(e.target.value)} />
          <br></br>
        
        <button className="oo">Gate 2</button>
      </form>
    </div>
  );
}
 
export default Dig;
