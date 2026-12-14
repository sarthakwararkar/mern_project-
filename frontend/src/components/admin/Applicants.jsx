import React, { useEffect } from 'react'
import ApplicantsTable from './ApplicantsTable'
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import axios from 'axios';

const Applicants = () => {
  const params = useParams();
  const dispatch = useDispatch() ;
  const {applicants} = useSelector(store=>store.application);
  useEffect(()=>{
    const fetchAllApplicants = async () =>{
      try{
        const res = await axios.get(`${APPLICATION_API_END_POINT}/${params.id}/applicants` , {withCredentials:true});
        if(res.data.success){
          dispatch(setAllApplicants(res.data.job));
        }
      } 
      catch (error) {
        console.log(error) ;
      }
    }
    fetchAllApplicants() ;
  },[]);
  return (
    <div>Applicants
        <div><ApplicantsTable/></div>
    </div>
    
  )
}

export default Applicants