import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'

const Datasharing = () => {
    const [storage,setstorage]=useState({
      id:sessionStorage.getItem("id") || "" ,
      name: sessionStorage.getItem("name") || "",
      price: sessionStorage.getItem("price") || "",
      ratting: sessionStorage.getItem("ratting") || ""
    })
    const [product,setproduct]=useState([]);


    const handle_name = (e)=>{
        setstorage({...storage ,[e.target.name]:e.target.value})
        // sessionStorage.setItem(e.target.name , e.target.value)
        
    }

    
    const put_data =(e)=>{
      e.preventDefault();
      axios.put(`http://localhost:8000/product/${storage.id}`,storage)
    }
     const delete_data =(e)=>{
      e.preventDefault();
      axios.delete(`http://localhost:8000/product/${storage.id}`,storage)
    }
    useEffect((req,res)=>{
      axios.get("http://localhost:8000/product")
      .then((res)=> setproduct(res.data))
    },[])
    console.log(product)
  return (
    <div>
      <form >
        ID : <input name='id' onChange={handle_name} value={storage.id} /><br />
        Name :  <input name='name' onChange={handle_name} value={storage.name} /><br />
        Price : <input name='price' onChange={handle_name} value={storage.price}/><br />
        Ratting :  <input name='ratting' onChange={handle_name} value={storage.ratting}/><br />
      
        <button onClick={put_data}>Update</button> &nbsp;
        <button onClick={delete_data}>Delete</button>
      </form>
      {/* <div>
        {product.map((i)=>{
          return(
            <>
            =============================<br />
            Product ID : {i.id}<br />
            Name : {i.name}<br />
            Price : ${i.price}<br />
            </>
          )
        })}
      </div> */}
    </div>
  )
}

export default Datasharing
