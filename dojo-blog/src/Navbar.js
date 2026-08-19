import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="ko"><u className="ii">
      <span style={{color: 'gray', marginLeft: '10px',
      }}>Mr</span> <span className="ff">Frog</span> <span style={{
        color: 'gray',}}>Blog</span></u></h1>
      
      <div className="navbar">
        <Link style={{color: 'yellow', marginLeft: '10px',}}to="/"><b className="bb">Home</b></Link>
        

       <Link style={{color: 'green', marginLeft: '10px'}}to="/servic"><b>Servic</b></Link>
        <Link style={{color:'blue', marginLeft: '10px'}} to="/contact"><b>Contact</b></Link>
        <Link style={{color:'brown', marginLeft: '10px'}} to="/Gate"><b>Gate</b></Link>
        <Link style={{color:'red', marginLeft: '10px' }} to="/Dig"><b>Dig</b></Link>
        
      </div>
    </nav>
  );
}
 
export default Navbar;