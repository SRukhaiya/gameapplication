import {useState,useEffect} from "react";
function Postdata(){
    const[name,setname]=useState([]);


    useEffect(()=>{
    let flag=false;

    fetch("https://jsonplaceholder.typicode.com/posts",
        {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
          body:JSON.stringify(
            
            {
           userid:34,
           title:"react server integrate",
           body:"start the content"
        },{
              userid:4,
           title:" integrate",
           body:" content"
        }) }).then(res=>res.json()).then(data=>{if(!flag){
            setname(prev=>[...prev,data]);
        }});

        return ()=>{flag=true};
        },[]);
     return(
      <ul>
        {name.map(datas=>(
            <li key={datas.userid}>{datas.title}</li>
        ))}
      </ul>
    )
}

export default Postdata;