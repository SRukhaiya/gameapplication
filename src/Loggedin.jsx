function Loggedin(props){
if(!props.isloggedin ){
    return <h1>Logged in</h1>
    }else{
return <h2>Log in first !!!</h2>
    }
}

export default Loggedin;








// return(
//     <p>{props.isloggedin? "yes you are logged in" : "no try logging in"}</p>
// )