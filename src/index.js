import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import "./style.css"

const root = ReactDOM.createRoot(document.getElementById('root'));

function Number()
{
  const [number,setNumber] = useState(null);
  const generateNum = () => {
    const random = Math.floor(Math.random()*100)+1;
setNumber(random);
  }
  return(
<div className='container'>
  <h1 style={{marginTop:"40px",textAlign:"center",color:"white" }}>Randon Number Generator</h1>
  <div className='mark'>
    
 {number ? number:"?"}<br></br>
   

<div className='line'>
  {number === null 
 ? <p>Not number generated yet</p>
  :<p>Number between 1 to 100</p>
  }
   </div>
  </div>
 
<div className='btn'>
 <button style={{width:"20%",padding:"2px"}}  onClick={generateNum}>Random Number</button>
</div>
 
  </div>
  )
}



root.render(<Number/>)
  
