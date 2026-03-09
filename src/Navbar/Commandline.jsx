import {themes} from "./themes.js"

function Commandline(){

    const themename=import.meta.env.VITE_THEME;
    const theme=themes[themename];

    return(
        <>
<div style={{backgroundColor:theme.background,color:theme.text}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Temporibus amet adipisci, nihil odit veniam dicta velit, earum est suscipit tenetur animi numquam vitae quibusdam accusamus voluptas minima fugiat tempore ea?</div>
<button style={{backgroundColor:theme.button,color:theme.text}}>Submit</button>
</>
    )
}

export default Commandline;