// import {Button} from "@mui/material"
import {Button,Card,CardContent,Typography} from "@mui/material"
function Materialui(){
    return(
        <>
<Button variant="contained" color="red" >Click me</Button>
<Card >
    <CardContent>
       
        <Typography sx={{border:"2px solid red",color:"pink",backgroundColor:"blue"}} variant="h1"  >Hello All</Typography>
        <Typography>Have a good day</Typography>
    </CardContent>
</Card>
</>
    )
}

export default Materialui;