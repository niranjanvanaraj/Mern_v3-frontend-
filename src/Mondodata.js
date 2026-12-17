import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'

function Mondodata() {
    const [name,setname]=useState("");

    const change = () => {
        axios.post("http://localhost:8000/add", {name})
    }
    
  return (
    <div>
      <input onChange={(e)=>{setname(e.target.value)}}></input><br/>
      {name}
      <button onClick={change}>Send Data</button>
    </div>
  )
}

export default Mondodata
