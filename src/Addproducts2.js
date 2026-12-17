import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

const Addproducts2 = () => {
  const [products, setProducts] = useState([]);
  const [storage,setstorage]=useState({
        id:sessionStorage.getItem("id") || "" ,
        name: sessionStorage.getItem("name") || "",
        price: sessionStorage.getItem("price") || "",
        ratting: sessionStorage.getItem("ratting") || ""
      })
  const [addedProduct, setAddedProduct] = useState({
    id: '',
    name: '',
    price: '',
    ratting: ''
  });
  const handleInputChange = (e) => {
    setstorage({
      ...storage,
      [e.target.name]: e.target.value
    });
  }
  const post_data = (e)=>{
      e.preventDefault();
      axios.post("http://localhost:8000/product",storage)
    }

  useEffect(() => {
    axios.get("http://localhost:8000/product")
      .then((res) => {
        setProducts(res.data);
      });
  }, []);

  return (
    <div>
      <h2>Add Product</h2>
        <form>
        ID : <input name='id' onChange={handleInputChange}/><br />
        Name : <input name='name' onChange={handleInputChange}/><br />
        Price : <input name='price' onChange={handleInputChange}/><br />
        Rating : <input name='ratting' onChange={handleInputChange}/> <br />
        <button onClick={post_data}>Post</button>
        
      </form>
    </div>
  )
}

export default Addproducts2
