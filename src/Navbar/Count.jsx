import { useEffect, useState } from "react";

function Count(){
    const[count,setcount]=useState(0);

    // didmounted and return method for componentwillunmount
    useEffect(()=>{
        console.log("component created");

        return()=>{
          console.log("component removed");
        }
    },[]);

    useEffect(()=>{
        if(count !==0){
      console.log("component updated");
      console.log("component updated to "+count);
        }
    },[count]);


    return(
     <button onClick={()=>setcount(count+1)}>Increase</button>
    //  <h1></h1>
    )
}

export default Count;