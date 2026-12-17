import React from 'react';
import axios from 'axios';
import { useState, useEffect } from 'react';

const Login = () => {
    useEffect ( ()=>{
        axios.get("http://localhost:8000/name")
    },[])
  return (
    <div>
      
    </div>
  )
}

export default Login
