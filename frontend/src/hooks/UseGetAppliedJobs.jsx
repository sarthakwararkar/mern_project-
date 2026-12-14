import { setAppliedJobs } from '@/redux/jobSlice'
import { APPLICATION_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const UseGetAppliedJobs = () => {
    const dispatch = useDispatch() ;
    useEffect(()=>{
     const fetchAppliedjobs = async ()=>{
        try {
            const res = await axios.get(`${APPLICATION_API_END_POINT}/get` , {withCredentials:true});
            if(res.data.success){
               dispatch(setAppliedJobs(res.data.application))
            }
        } catch (error) {
            console.log(error) ; 
        }
    
     }
     fetchAppliedjobs() ;
  }, [])
}

export default UseGetAppliedJobs