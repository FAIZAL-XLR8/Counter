import { configureStore } from "@reduxjs/toolkit";
import {slice1Reducer} from "./slicer1"

const stores = configureStore(
    {
        reducer : {
            // must be in this format slice_name : exported file from that slice (slice1Reducer representing reactslice.reducer)
            slice1 : slice1Reducer

        }
    }
);
export default stores;
// stores is a global object --> access har kisi ke pass hai