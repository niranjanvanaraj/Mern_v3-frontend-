import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Rating from '@mui/material/Rating';



const Addproduct = () => {

    const [item,setitem]=useState([]);
    const [element,setelement]=useState("");
    useEffect(()=>{
        axios.get(" http://localhost:8000/product")
        .then((res)=>{setitem(res.data)})
    },[])
    console.log(item.data)
    const filtered_data= item.filter((i)=>i.id.toString())

    

      

  return (
    <div>
      <h2>Available Product</h2>
      <div style={{
        display: "grid", 
        gridTemplateColumns : "auto auto auto auto",
        marginLeft: "2%"
}}>
           {filtered_data.map((i)=>(
           <div key={i.id} style={
            {
              marginTop:"2%",
              border:"3px solid lightgrey",
              borderRadius:"10%",
              background:"#dfdded",
              width:"80%",
              padding:"3%"
            }}>
            Product ID :{i.id}<br/>
            Name :{i.name}<br/>
            Price : ${i.price}<br/>
            <Rating name="read-only" value={i.ratting} readOnly />
          </div>
          
        ))}</div>
      
      
    </div>
  )
}

export default Addproduct
