import images from "../public/images.jpg";
function Header(){
    const navstyle={
        display:"flex",
        backgroundColor:"black",
        color:"white"
    }
return(
    <nav style={navstyle}>
        <img src={images}></img>
        <ul style={navstyle}>
            <li className=""><a>HOME</a></li>
             <li><a>ABOUT</a></li>
              <li><a>CONTACT</a></li>
               <li><a>REACH US</a></li>
        </ul>
    </nav>
)
}
export default Header;