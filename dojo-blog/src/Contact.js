import React from 'react'
import useFetch from "./useFetch";

const Contact = () =>{
  
  const {  } = useFetch('http://localhost:8000/blogs')
return (
    <div>
      <h1>Wonderfull</h1>
    <img src="../natb.avif" alt="The power of..."></img>
    </div>
    
  );
}
 
export default Contact;

