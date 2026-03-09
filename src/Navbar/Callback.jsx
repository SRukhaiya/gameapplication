import { useCallback } from "react";
import Usememometh from "./Usememometh";

function Callback(){
    const handleclick=useCallback(()=>{
     document.getElementById("text").style.backgroundColor="blueviolet";
      document.getElementById("text").style.color="yellow"
    },[])
    return(
        <>
<div style={{height:"fit-content",width:"fit-content"}} id="text">
Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima aut voluptas quos dignissimos eos deleniti voluptatem accusamus quasi labore magnam velit quod mollitia cupiditate nobis commodi, sapiente dolor ullam harum.
</div>
<button onClick={handleclick}>Change style</button>
<Usememometh/>
</>
    )
}

export default Callback