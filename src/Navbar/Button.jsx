import Navbar from "./Navbar";
import Cards from "./Cards";
// import {useState} from "react";
import "./App.css";
import Counter from "./Counter";
import Memo from "./Memo.jsx"
function Button(props){
// let isLoggedin=true;

const colors={
    backgroundColor:"teal",
    color:"pink"
}

function login(){
    alert("you are logged in")
}

function logout(){
    console.log("please first log in !!")
}



return(
    <>
  
<div style={colors}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis alias velit consectetur tempora! A, expedita numquam? Voluptas aliquid quidem architecto itaque omnis, cumque, fugiat fugit beatae, a iste non dolore tenetur porro quos illo? Voluptates reiciendis magnam modi dolorem maxime.</div>
    <button id="btn" className="box" disabled={!props.isLoggedin}  style={{color:props.isLoggedin? "green" :"red"}} onClick={props.isLoggedin? login: logout}>{props.isLoggedin? "LOGIN" : "LOGOUT"}</button>
<div className={props.isLoggedin? "active " :"inactive"}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis alias velit consectetur tempora! A, expedita numquam? Voluptas aliquid quidem architecto itaque omnis, cumque, fugiat fugit beatae, a iste non dolore tenetur porro quos illo? Voluptates reiciendis magnam modi dolorem maxime.
</div>
<div style={{color:"purple",backgroundColor:"yellow"}} >{props.isLoggedin?<Counter/>:<Cards/>}</div>
  
  <button className="btn btn-primary">Click</button>
  <Memo/>
  <Cards/>
</>
)
}

export default Button;





   // function handleclick(){
    //    console.log("button clicked") ;
    //    document.getElementById("btn").style.backgroundColor="red";
    // }

    /* <button id="btn" onClick={handleclick}>Click me</button> */


        // function handleclick(message){
    // document.getElementById("result").innerText=message;
    // }

//     function changingtxt(event){
//    document.getElementById("result").innerText=event.target.value;
//     }

   {/* <button onClick={()=>handleclick("Thanks for watching!!")}>Submit</button> */}
       {/* <input type="text" id="name" onChange={changingtxt} value="zakiya"/>
       <p id="result"></p> */}


//           function handleclick(event){
//     console.log(event.type);
//     console.log(event.target);
//     event.preventDefault();
//     event.stopPropagation()
//    }
//           <button onClick={handleclick}>Click</button>

//     const [name,setname]=useState("");
// return(
//         <>
//        <input type="text" value={name} onChange={(e)=>setname(e.target.value)}/>
//        <p>{name}</p>
//        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi blanditiis eius suscipit maxime laudantium porro dolorem veniam odit, iusto excepturi nobis molestiae quisquam, sint adipisci? Voluptatum in fugit dolores dicta, quis delectus,<span><strong>{name}</strong></span> facilis consectetur ipsam dolore quasi fuga quaerat architecto.</p>
//         </>
//     )


//     const [ison,setison]=useState(false);
// return(
// <button onClick={()=>setison(!ison)}>
//     {ison? "ON":"OFF"}
// </button>
// )