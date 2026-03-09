
function Cards(props){
const colors={
    border:"2px groove red",
    backgroundColor:"yellow",
    width:"fit-content",
    display:"inline-block"
}

const name="sayed rukhaiya";

return(
    <>
    <div style={colors}>
        <h1>{name}</h1>
        <img src={props.image}></img>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet, illo.</p>
        <button>{props.btn}</button>
    </div>
    <button className="btn btn-success">Click</button>
    </>
)
}

export default Cards;