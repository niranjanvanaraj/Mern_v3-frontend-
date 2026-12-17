import React from 'react'
import axios from 'axios';
import './Regristration.css'
import { useState , useEffect } from 'react'
import Button from '@mui/material/Button';


const Regristration = () => {
  const [value, setValue] = useState({ name:"", regno:"", dept:"", num:"", email:"" }); 
  const [error, setError] = useState({ nameError:"", regnoError:"", deptError:"", numError:"", emailError:""}); 

  function change_input(e) { 
    setValue({ ...value, [e.target.name]: e.target.value }); 
  } 

  const handle_confirm = (e)=>{
    e.preventDefault();
    axios.post("http://localhost:8000/register", value);
    let localErrors = {nameError:"", regnoError:"", deptError:"", numError:"", emailError:""}; 
    let hasError = false; 
    if (value.name === "") 
      { 
        localErrors.nameError = "The field is required."; 
        hasError = true; 
      } 
      if (value.regno === "") 
      { 
        localErrors.regnoError = "The field is required."; 
        hasError = true; 
      } 
      if (value.dept === "") 
      { 
        localErrors.deptError = "The field is required."; 
        hasError = true; 
      } 
    if (value.num.length < 10) 
      {
        localErrors.numError = "The field is required.";
        hasError = true; 
      } 
    if (value.email === "") 
      {
        localErrors.emailError = "The field is required."; 
        hasError = true;
      } 
    setError(localErrors); 
    if (hasError === false) 
      { alert("Form Submitted Successfully!") }
  }

  return (
    <div className='register'>
      <div style={{fontSize: "larger", opacity:"0%"}}>
        <center>Register Page</center>
      </div>
      
     
      <div className='input_fields'>
      
        <label>Name</label>
        <span className="error-text">{error.nameError}</span>
        <input name='name' type='text' onChange={change_input}/><br />

        <label>Register Number</label>
        <span className="error-text">{error.regnoError}</span>
        <input name='regno' onChange={change_input} /><br />
        
        <label>Department</label>
        <span className="error-text">{error.deptError}</span>
        <input name='dept' onChange={change_input} type='text'/><br />

        <label>Mobile Num</label>
        <span className="error-text">{error.numError}</span>
        <input name='num' onChange={change_input} type='number'/><br />

        <label>E-Mail</label>
        <span className="error-text">{error.emailError}</span>
        <input name='email' onChange={change_input} type='email'/><br />


      <Button variant="contained" onClick={handle_confirm}>Confirm</Button>
      
      </div>
    </div>
  )
}

export default Regristration
