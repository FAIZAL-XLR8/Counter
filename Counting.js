import {Increament, Decreament, Reset} from "./slicer1.js"
import { useDispatch, useSelector } from "react-redux";
export default function Counting()
{
    const count = useSelector((globalState) => globalState.slice1.count)
    // useSelector subscribes to the store and any change in store state variables triggers a change in UI by useSelector re rendering those
    const dispatch = useDispatch();
    return(
        <>
            <h1>Counter is {count}</h1>
           <button onClick={() => {
             dispatch(Increament())
           }}>Increament {count}</button>
           <button onClick={() => {
            dispatch(Decreament())
           }}>Decreament {count}</button>
           <button onClick={() =>  dispatch(Reset())}>Reset</button>
        </>
    );
}