import { createSlice } from "@reduxjs/toolkit";
import { Satellite } from "lucide-react";
import { act } from "react";

const jobSlice = createSlice({
    name: "job",
    initialState: {
        allJobs: [],
        allAdminJobs: [],
        singleJob: null,
        loading: false,
        searchJobBytext: "",
        allAppliedJobs: [],
        searchedQuery:"" ,
    },
    reducers: {
        //actions
        setAllJobs: (state, action) => {
            state.allJobs = action.payload;
        },
        setSingleJob: (state, action) => {
            state.singleJob = action.payload
        },
        setAllAdminJobs: (state, action) => {
            state.allAdminJobs = action.payload
        },
        setsearchJobBytext: (state, action) => {
            state.searchJobBytext = action.payload
        },
        setAppliedJobs: (state, action) => {
            state.allAppliedJobs = action.payload
        },
        setSearchedQuery:(state ,action)=>{
            state.searchedQuery = action.payload 
        }

    }
})

export const { setAllJobs, setSingleJob, setAllAdminJobs, setsearchJobBytext, setAppliedJobs , setSearchedQuery} = jobSlice.actions;
export default jobSlice.reducer;