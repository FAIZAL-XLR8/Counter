import React from "react";
import ReactDOM from "react-dom/client"
import Counting from "./Counting";
import { Provider } from "react-redux";
import stores from "./store.js";
import CustomCounting from "./customCount.js";
function App ()
{
    return (
       
        <Provider store={stores}>
        <Counting></Counting>
        <br></br>
        <br></br>
        
        <CustomCounting></CustomCounting>
        </Provider>
        
        
    )
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App></App>);