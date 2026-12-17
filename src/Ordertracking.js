import React from 'react'
import axios from 'axios'
import './Ordertracking.css'
import { useState,useEffect } from 'react'

import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Rating from '@mui/material/Rating';


function Ordertracking() {
const steps = [
  'confirmed',
  'shipped',
  'delivered'
];

const [element,setelement]=useState([]);
const [search,setsearch] = useState("");
const [display,setdisplay]=useState(false);

  useEffect (()=>{
    axios.get("http://localhost:8000/product")
    .then((res)=>{setelement(res.data)
      console.log(res.data)
    })
  },[])

  const posting = ()=>{
    axios.post("http://localhost:8000/product",{
      "name":"srinaveen",
      "dept":"IT"
    })
  }

  const filtered_data= element.filter((i)=>i.id.toString().includes(search))

  return (
    <div calassName='ordertrack'>
      
      <center><h1>Track Order</h1></center>
      Enter Id : <input onChange={(e)=>setsearch(e.target.value)}/>
      <button onClick={()=>setdisplay(true)}>Search</button>
      <div className='datadisplay'>

      {display && search !== "" && filtered_data.map((i)=>(
        <div key={i.id} >
          Product ID : {i.id}<br />
          Name : {i.name}<br/>
          Price : ${i.price}<br/>
          <Rating name="read-only" value={i.ratting} readOnly />
         
          {/* <div>
            <img src={i.product_img} alt="product" width="200px" height="200px"/>
          </div> <br /> */}
          <Box sx={{ width: '130%' }}>
              <Stepper  alternativeLabel>
                {steps.map((label) => (
                <Step>
                  <StepLabel>{label}</StepLabel>
                </Step>
                ))}
              </Stepper>
          </Box>
        </div>
         
      ))}
      </div>

      {/* <button onClick={posting()}>post data</button> */}

       
    </div>
  )
}

export default Ordertracking
