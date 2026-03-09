import {configureStore} from "@reduxjs/toolkit";
import reduxReducer from "../reducer/reduxReducer.js"


const Cart=configureStore({
    reducer:reduxReducer})

export default Cart;