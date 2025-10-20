import { useState } from "react";
import { useDispatch } from "react-redux";
import { CustomIncreaser } from "./slicer1";
export default function customCounting()
{
   
    const [number, setNumber] = useState("");
    const dispatch = useDispatch();
    
     function handleClick()
    {
        
        dispatch(CustomIncreaser(Number(number)));
        setNumber("");
    }
    return(
        <>
            <input type="number" value = {number} onChange={(event) => setNumber(event.target.value)}></input>
            <button onClick={handleClick}>Submit</button>
        </>
    )
}