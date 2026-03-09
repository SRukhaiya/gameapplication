import {useState,useEffect} from "react"
import axios from "axios";
function Axiosdata(){
  const[products,setproducts]=useState([]);

  useEffect(()=>{
    axios.get("https://fakestoreapi.com/products").then(res=>setproducts(res.data));
  },[])
    return(
<ul>
  {products.map(el=>(
    <li>{el.description}</li>
  ))}
</ul>
    )
}

export default Axiosdata;