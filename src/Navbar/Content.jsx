import React from "react";
class Content extends React.Component{

  constructor(props){
    super(props);
    this.state={
      count:0
    }
  }

  componentDidMount(){
    console.log("component created");
  }

  componentDidUpdate(){
    console.log("component updated");
  }

  componentWillUnmount(){
    console.log("component removed");
  }
  render(){
    return(
   <button onClick={()=>this.setState({count:this.state.count+1})}>Increment</button>
    )
  }
}

export default Content;