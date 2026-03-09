function Propagation(){
 function parentevent(){
    alert("parent element")
 }

function childevent(e){
    e.stopPropagation();
    alert("child element")
}

    return(
<>
{/* stop event propagation */}
<div  style={{backgroundColor:"red"}}>
<div onClick={parentevent} style={{width:"fit-content",backgroundColor:"yellow"}}>
    <button onClick={childevent}>
        Admit
    </button>
    </div>
</div> 

</>
    )
}

export default Propagation;






{/* bubbling phase
<div  style={{backgroundColor:"red"}}>
<div onClick={()=> alert("nested div")} style={{width:"fit-content",backgroundColor:"yellow"}}>
    <button onClick={()=>alert ("button is clicked")}>
        Admit
    </button>
    </div>
</div> */}

{/* capturing phase
<div onClickCapture={()=>alert("parent element")} style={{backgroundColor:"lavender"}}>
    <button onClick={()=>alert("child element")}>
        Sign up
    </button>
</div> */}