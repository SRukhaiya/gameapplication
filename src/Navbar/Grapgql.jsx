import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";


const getcountry=gql `query {
 countries{
code
name
capital
} }`

function Graphql(){
    const{data,loading,error}=useQuery(getcountry)

    if(loading) return <p>loading...... please wait</p>
    if(error) return <p>error couldn't fetch</p>
    return(
      <ul>
        {data.countries.map(el=>{
            return <li key={el.code}>{el.code}</li>
        })}
      </ul>
    )
}

export default Graphql;