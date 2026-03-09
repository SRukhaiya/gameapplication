import {StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import {ApolloClient,InMemoryCache,HttpLink} from "@apollo/client";
import {ApolloProvider} from "@apollo/client/react";

import Graphql from './Navbar/Grapgql.jsx'
import Commandline from './Navbar/Commandline.jsx';
import Postdata from './Navbar/Postdata.jsx';
import Axiosdata from './Navbar/Axiosdata.jsx';
import App from './App.jsx';


// const client=new ApolloClient({
//   link:new HttpLink({uri:"https://countries.trevorblades.com/"}),
//   cache:new InMemoryCache()
// })
createRoot(document.getElementById('root')).render(
  <StrictMode>
   {/* <ApolloProvider client={client}> */}
    <App/>
   {/* </ApolloProvider> */}
  </StrictMode>,
)



// <Provider store={Cart}>s
//     <Propagation />
// </Provider>


    {/* <BrowserRouter>
<Materialui/>
</BrowserRouter> */}

// import {BrowserRouter} from "react-router-dom"
// import Materialui from './Navbar/Materialui.jsx'