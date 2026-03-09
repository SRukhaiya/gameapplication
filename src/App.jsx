import { Routes,Route,Link } from "react-router-dom";
import Count from "./Navbar/Count";
import Propagation from "./Navbar/Propagation";
import Button from "./Navbar/Button";
import Cards from "./Navbar/Cards";
import Navbar from "./Navbar/Navbar";
import {lazy,Suspense} from "react"


function App(){
    // code splitting 
    const Buttonscomp= lazy(()=>import("./Navbar/Button.jsx"))
    return(
  <Suspense fallback={<h1>loading ...please wait </h1>}>
     <Buttonscomp/>
  </Suspense>

    )
}

export default App;


    //   <>
    //     <nav>
    //         <Link to="/">Home</Link>
    //         <Link to="/Button">Button</Link>
    //          <Link to="/Cards">Cards</Link>
    //           <Link to="/Navbar">Navbar</Link>
    //     </nav>
        
    //     <Routes>
    //         <Route path="/" element={<Propagation/>}  />
    //         <Route path="/Button" element={<Button/>}  />
    //         <Route path="/Cards" element={<Cards/>}  />
    //         <Route path="/Navbar" element={<Navbar/>}  />
    //     </Routes>

    //     </>

















































// import Button from "./Navbar/Button";


// function App(){
// return(
//   <Button/>
// )
// }

// export default App;








// import {useSelector,useDispatch} from "react-redux"
// import { increment,decrement } from "./action/TodoAction"

//   const count= useSelector(state=>state.count);
// const dispatch=useDispatch();
//   return(
//     <>
//  <h1>Counter values</h1>
// <p>{count}</p>
//  <button onClick={()=>dispatch(increment())}>+</button>
//   <button onClick={()=>dispatch(decrement())}>-</button>
//  </>
//   )
















// import Store from "./stores/AddToDoStore.js";
// import { useState,useEffect } from "react";
// import {increment,decrement} from "../src/action/TodoAction.js";

// function App(){
//   const[count,setcount]=useState(Store.getcount());

//   useEffect(()=>{
//       const onDiffers=()=>{setcount(Store.getcount())};
//       Store.AddChangeListener(onDiffers);
//   },[])

//   return(
//     <>
// <h1>Counter ADD TO CART</h1>

// <button onClick={increment}>+</button>
// <span>{count}</span>
// <button onClick={decrement}>-</button>
// </>
//   )
// }

// export default App;







{/* <Cards image={images}  btn="html" />
<Cards image={images}  btn="css" />
<Cards image={images}  btn="js" />
<Cards image={images}  btn="bootstrap" /> */}

{/* <Wonderworld/>
<MultipleButtons/> */}
































// // import Content from "./Content.jsx";
// // import Navbar from "./Navbar.jsx";
// // import Cards from "./Cards.jsx";
// // import images from "../public/images.jpg";

// import Wonderworld from "./Navbar/Wonderworld.jsx";
// import MultipleButtons from "./Navbar/MultipleButtons.jsx";
// import Loggedin from "./Loggedin.jsx";
// import Mapping from "./Mapping.jsx";
// // import React from "react";