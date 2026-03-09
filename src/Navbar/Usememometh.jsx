import { useMemo } from "react";
function Usememometh(){

    const results=useMemo(()=>{
    let sum=0;
    for(let i=0;i<=500000;i++){
        sum+=i //sum=sum+i

    }
    return sum;
    },[])
    return(
       <div>Our Customers are {results} all across the world</div>
    )
}

export default Usememometh;