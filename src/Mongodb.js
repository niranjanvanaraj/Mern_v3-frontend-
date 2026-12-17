import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'

const Mongodb = () => {
    const [name,setname]=useState({name : "", mail:"", pass:""})
    const [value,setvalue]=useState({age:"",gender:""})
    const [userdata,setuserdata]=useState([])

    const confirm_name= (e)=>{
        e.preventDefault();
        const combined_data=[name,value];
        axios.post("http://localhost:8000/name", name)
    }
    const change_name= (e)=>{
        setname({...name ,[e.target.name]:e.target.value})
    }
    const change_value= (e)=>{
        setvalue({...value ,[e.target.name]:e.target.value})
    }

    useEffect(()=>{
        axios.get("http://localhost:8000/name")
        .then(res =>setuserdata(res.data))
        .catch((err)=>{console.log(err.message)})
    },[])
    console.log(userdata[2])

    const check_data=()=>{
        if (userdata[2].pass==12435){
            console.log("sucess")
        }else{
            console.log("Not sucess")
        }
    }
    
  return (
    <div>
        <form>
            Name : <input type='text' onChange={change_name} name='name' /><br />
            Mail :<input type='email' onChange={change_name} name='mail'/><br />
            Password :<input type='password' onChange={change_name} name='pass'/><br />
            Age : <input type='number' onChange={change_value} name='age'/><br/>
            Gender : <input type='text' onChange={change_value} name='gender'/><br/>
            <button onClick={confirm_name}>Submit</button><br/>
        </form>
        <button onClick={check_data}>Check Data</button>
    </div>
  )
}

export default Mongodb
