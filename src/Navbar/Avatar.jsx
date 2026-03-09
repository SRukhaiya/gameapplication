import Mapping from "../Mapping.jsx";
import Button from "./Button";
import Navbar from "./Navbar.jsx";
import Framer from "./Framer.jsx";
import Transition from "./Transition.jsx";

function Avatar(){

    return(
        <>
        {/* <Button isLoggedin={true}/> */}
        <Transition/>
        
        </>
    ) 
}

export default Avatar;




//    <Button isLoggedin={false}/>

//   function changecolor(){
//    document.getElementById("text").style.backgroundColor="teal";
//    document.getElementById("text").style.color="white";
//     }



//  function mouseenter(){
//    document.getElementById("para").style.backgroundColor="red";
//     document.getElementById("para").style.color="white";
//      document.getElementById("para").style.fontSize="20px";
//  }


//         <>
// <input id="text" onKeyDown={(e)=>{if(e.key=="a") alert("enter is pressed")}}></input>
// <div id="para" onMouseOver={mouseenter}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur doloribus facere dolore nobis accusamus quidem nesciunt eos mollitia quia modi. Blanditiis dignissimos aperiam veniam animi illo expedita! Quos, rerum? Cupiditate!</div>
// <ul onClick={(e)=>console.log(e.target.innerText)}>
//     <li>Cup</li>
//     <li>Coffee</li>
// </ul>
// </>