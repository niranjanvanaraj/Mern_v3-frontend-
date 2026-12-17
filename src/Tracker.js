import React from 'react'
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { useState,useEffect } from 'react';
import axios from 'axios';
import './Tracker.css';


function Tracker() {
    const [value,setValue]=useState([]);
    const [datas,setdatas]=useState("");

    function tracker(e){
        setdatas(e.target.value);
        console.log(datas)
    }

    useEffect(()=>{
        axios.get("http://localhost:8000/")
        .then((res)=>{
           setValue(res.data);
            
        })
    },[])

    const usechange=()=>{
        axios.post("http://localhost:8000/data",
        [
            { name:"raja",dept:"cse"},
            { name:"ram",dept:"cyber"},
            { name:"deepak",dept:"mech"},
            { name:"sethu",dept:"it"}
        ]   
        )
    }


  return ( 
  <>
       <input onChange={tracker} /><br/>
       <button onClick={usechange}>use change</button>
    {
            value
            .filter((i) => i.orderid.toString().includes(datas))
            .map((item) => (
                <div key={item.orderid}>
                    <p>{item.orderstatus}</p>
                    <p>{item.orderlocation}</p>
                    <p>{item.ordername}</p>

            <Stack direction="row" spacing={3}>
        
            <Chip  style={item.orderstatus=="confirmed" || item.orderstatus=="shipped" || item.orderstatus=="delivered" || item.orderstatus=="return" ?
                {width:"9%",background:"rgb(84, 178, 84)",borderRadius:"44%"} : 
                {width:"9%",background:"rgb(174, 192, 174)"}}/>
            <Chip style={item.orderstatus=="shipped" || item.orderstatus=="delivered" || item.orderstatus=="return" ?
                {width:"9%",background:"rgb(79, 175, 79)",borderRadius:"44%"} : 
                {width:"9%",background:"rgb(174, 192, 174)"}}/>
            <Chip style={item.orderstatus=="delivered" || item.orderstatus=="return" ?
                {width:"9%",background:"rgb(72, 176, 72)",borderRadius:"44%"} : 
                {width:"9%",background:"rgb(174, 192, 174)"}}/>
            <Chip style={item.orderstatus=="return" ?
                {width:"9%",background:"rgb(66, 177, 66)",borderRadius:"44%"} : 
                {width:"9%",background:"rgb(174, 192, 174)"}}/>
       
            </Stack>
                </div>
            ))}
    </>
  )
}

export default Tracker
