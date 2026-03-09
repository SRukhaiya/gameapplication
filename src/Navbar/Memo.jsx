import { memo } from "react"
import Callback from "./Callback";

const Rendering=memo(()=>{
    console.log("hello");
    return (
        <>
    <h1>Welcome all</h1>
    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto inventore magni aliquid dolor nulla aut quis? Dolorem alias, aliquid laudantium neque cumque vel provident, qui earum aperiam esse ex illum?</p>
  <Callback/>
   </>
    )
}
)

export default Rendering;