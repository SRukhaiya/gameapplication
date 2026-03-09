import {motion} from "framer-motion";
import {useState,useEffect} from "react";
const colors=["red","pink","blue","teal","yellow"];
const colorstext=["purple","white","black","white","black"];
export default function Framer(){
  const[index,setindex]=useState(0);

  useEffect(()=>{
   const timer=setTimeout(()=>{
    setindex((previndex)=>(previndex+1)%colors.length)
   },3000);

  const texttimer=setTimeout(()=>{
    setindex((previndex)=>(previndex+1)%colorstext.length)
   },3000);

   return()=>clearTimeout(timer,texttimer);
  },[index])
    return(
<motion.h1 whileTap={{scale:1.5,backgroundColor:colors[index],color:colorstext[index]}} style={{backgroundColor:"red", textAlign:"center",margin:"50px"}}>
    This is the heading block!!
</motion.h1>
    )
}

 