import React from 'react'
import useFetch from "./useFetch";
import contact from './Contact';


const Servic = () =>{
  
  const {  } = useFetch('http://localhost:8000/blogs')

const radio = [
{
title: 'Location',
info: 'New dist 41',
direction: 'North',
},
{
title: 'Monday',
info: 'New dist 41',
direction: 'East',
},

{
title: 'Friday',
info: 'New dist 41',
direction: 'West',
},
{
title: 'Saturday',
info: 'New dist 41',
direction: 'South',
},
];





return (
  
    <div className='fr'>
      <h1>Address</h1>
      <h1>Location: New dist 41</h1><br></br>
        <h2>Email: uguiguiuhuh@gmail.com</h2>  <br></br>
       <h2>phone:444 -65665-5454</h2>
       <a href="#radio">view </a>

<div>
  <span>ghgghghjj</span>
  <h1>Gfjhfghjgjhgjhghhftdtddfdgfjhh</h1>
</div>
<div className="radio-gride">
{radio.map((radio) => (
  <div key={radio.title} className='radio' >
    <h3>{radio.title}</h3>
    <p>{radio.info}</p>
    <p>{radio.direction}</p>
  </div>
))}
          <a href="#Servic">Servic</a>
             
</div>
<style>{`
        * {
          box-sizing: border-box;
          }

.radio-gride{
display-flex;
grid-template-columns: repeat(4, minmax(220px, 1fr));
gap: 22px;
}

.radio {
          background: lightblue;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 24px 20px;
          box-shadow: 0 10px 22px rgba(15, 23, 42, 0.04);
          transition: 0.25s ease;

}

`}</style>
      </div>
  );
};
 
export default Servic;
