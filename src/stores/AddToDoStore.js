import AppDispatcher from "../dispatcher/AppDispatcher.js"

let count=0;
let activities=[];

const Store={
    getcount(){
        return count;
    },

    AddChangeListener(activity){
       activities.push(activity);
    },

    emitchange(){
       activities.forEach(el=>el());
    }
};


AppDispatcher.register(action=>{
    switch(action.type){
        case "increment":
            count++;
            Store.emitchange();
            break;
        case "decrement":
            count--;
            Store.emitchange();
            break;
        default :
        break;
    }
})

export default Store;

