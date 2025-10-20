import { createSlice } from "@reduxjs/toolkit";
const reactslicer = createSlice
({
    name : "slice1",
    initialState : {count : 0},
    reducers : 
    {
        Increament : (state) => {state.count = state.count + 1},
        Decreament : (state) => {state.count = state.count - 1}, 
        Reset : (state) => {state.count = 0},
        CustomIncreaser : (state, action) => {state.count += action.payload}
        // action object contains type and payload as properties
    }
}) 
export const {Increament, Decreament, Reset, CustomIncreaser} = reactslicer.actions;
//reactslicer.reducer contains all the reducer's object with property {type : "slicer1/incr", slicer1/decr, payload : argurments sent by dispatch} 
export const slice1Reducer =  reactslicer.reducer;