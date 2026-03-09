import Counter from "./Counter.jsx"
import { useState } from "react";
import "./index.css";
function Navbar(){
  const[show,setshow]=useState(false);
return(
    <>
    <button className="btn">Hover me !!</button>
   <button onClick={()=>setshow(!show)}>change styling of your div</button>
   <div className={`box ${show?"show":""}`}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, neque.</div>
    <br/>
   <div className="loader"></div>
    </>
)
}


export default Navbar;



// function Navbar(){
//     const[name,setname]=useState("");
// return(
//     <>
//     <h1>Enter your name</h1>
// <input type="text" value={name} onChange={(e)=>setname(e.target.value)}></input>
// <h2>HEllo {name} welcome to our website !!</h2>
// </>
// );
// }


// function Navbar(){
//     const[form,setform]=useState({
//         username:"",
//         email:""
//     })

//     function handleuser(e){
//         setform({
//         ...form,
//         [e.target.name]:e.target.value
       
//     })
//     document.getElementById("result").innerText= e.target.value;
//     }

//     function handleemail(e){
//          setform({
//         ...form,
//         [e.target.name]:e.target.value
       
//     })
//         document.getElementById("email").innerText= e.target.value;

//     }
//     return(
//         <>
//         <input type="text" name="username" onChange={handleuser}></input>
//          <input type="email" name="email" onChange={handleemail}></input>
//         <p id="result"></p>
//         <h2 id="email"></h2>
//         </>
//     )



//     const[todo,settodo]=useState([]);
//     const[text,settext]=useState("");

//     function clickedbtn(){
//         settodo([...todo,text]),
//         settext("")
//     }
// return(
//     <>
//     <input type="text" value={text} onChange={e=>settext(e.target.value)}></input>
//     <button onClick={clickedbtn}>ADD</button>
//     <br/>
//        <ul>
//         {todo.map(el=>
//             <li>{el}</li>
//         )}
//        </ul>
//     </>
// )
// }

//     const[users,setuser]=useState([]);

//     useEffect(()=>{
//     fetch("https://jsonplaceholder.typicode.com/users").then(res=>res.json()).then(data=>setuser(data));
//     },[])
// return(
//     <>
// <ul>
//     {users.map( (el) =>
//     <>
    
//         <li key={el.id} style={{listStyle:"none"}}>Name:{el.username} &nbsp; email:{el.email}</li>
//         <h2>{el.id}</h2>
       
//         </>
//     )}
// </ul>
// <h2>{props.setcount}</h2>
// </>

// )







//     const[show,setshow]=useState(false);
// return(
//     <>
// <button onClick={()=>setshow(!show)}>Click</button>
// {show || <button>Log in </button>}
// </>
// )
// }


//   let status="success";
   
//    switch(status){
//     case "loading":
//         return <h1>Loading .....</h1>
//     case "error":
//         return <h2>error...</h2>
//         case "success":
//             return <h3>Success...</h3>
           
//    }

//    return(
// <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est sed quod esse inventore amet dicta cupiditate ea molestiae voluptatibus aspernatur.</p>
//    );
   
// }










//         const[todo,settodo]=useState([]);
//     const[text,settext]=useState("");

//     function clickedbtn(){
//         settodo([...todo,text]),
//           settext("")
//     }
// return(
//     <>
//     <input type="text" value={text} onChange={e=>settext(e.target.value)}></input>
//     <button onClick={clickedbtn}>ADD</button>
//     <br/>
//        <ul>
//         {todo.map(el=>
//             <li>{el}</li>
//         )}
//        </ul>
//     </>
// )



//     const[users,setuser]=useState([]);
//     const[count,setcount]=useState(0);
    
//     useEffect(()=>{
//         if(count<=5){return}
//     fetch("https://jsonplaceholder.typicode.com/users").then(res=>res.json()).then(data=>setuser(data));
//     },[count])

//     return(
//     <>
// <ul>
//     <button onClick={()=>setcount(count+1)}>Click me</button>
//     {users.map( (el) =>
//     <>
    
//         <li key={el.id} style={{listStyle:"none"}}>Name:{el.username} &nbsp; email:{el.email}</li>
//         <h2>{el.id}</h2>
       
//         </>
//     )}
// </ul>

// </>

// )