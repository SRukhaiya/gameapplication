import {useState} from "react";
import Navbar from "./Navbar";
function Counter(){
    const [count,setcount]=useState(5);
    return(
        <>
<button onClick={()=>setcount(count=>count+1)}>Increase</button>
<button onClick={()=>setcount(count=>count-1)}>decrease</button>
<div>count is {count}</div>
<h1>{count}</h1>
<Navbar setcount={setcount}/>
</>
    );
}

export default Counter;