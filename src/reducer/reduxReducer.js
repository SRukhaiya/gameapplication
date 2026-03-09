
const intialstate={
    count:0
};

function reduxReducer(state=intialstate,action){
    // switch(action.type){
    //       case "increment":
    //     return {
    //           ...state,
    //         count:state.count+1
    //     };
    //     case "decrement" :
    //         return {
    //             ...state,
    //             count:state.count-1
    //         };

    //         default:
    //             return state;
    // }

    if(action.type==="increment"){
        return{
            ...state,
            count:state.count+1
        }
    }
    else if (action.type==="decrement"){
          return{
            ...state,
            count:state.count-1
        }
    }
    else{
        return state
      
    }

}


export default reduxReducer;