import {CSSTransition} from "react-transition-group";
import {useState,useRef} from "react";
import "./App.css"
export default function Transition(){
    const[show,setshow]=useState(false);
    const ref=useRef(null);
    return(
     <div>
        <button onClick={()=>setshow(!show)}>Click</button>

        <CSSTransition
        in={show}
        timeout={400}
        classNames="fade"
        unmountOnExit
        nodeRef={ref}>
            <div ref={ref} className="box">This is the content</div>
        </CSSTransition>
     </div>
    )
}
