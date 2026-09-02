import React, { useEffect, useState } from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useParams } from 'react-router-dom'

import axios from 'axios'
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant'
import { setSingleJob } from '@/redux/jobSlice'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'

const Jobdescription = () => {

    const params = useParams() ;
    const jobId = params.id 
    const {singleJob} = useSelector(store=>store.job);
    const {user} = useSelector(store=>store.auth) ;
    const dispatch = useDispatch();
    const isInitiallyApplied = singleJob?.applications?.some(application=>application.applicant == user?._id) || false;
    const [isApplied , setisApplied] = useState(isInitiallyApplied)
   

    
    useEffect(()=>{
        
        const fetchSingleJob = async () =>{
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}` , {
                    withCredentials:true ,
                })

                if(res.data.success){
                   dispatch(setSingleJob(res.data.job))
                   setisApplied(res.data.job.applications.some(application =>application.applicant==user?._id))
                }
            } catch (error) {
                console.log(error)
            }
            
        }
        fetchSingleJob();
    },[jobId , dispatch ,user?._id])

    const ApplyJobHandler = async () =>{
        try {
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}` ,{
                withCredentials:true ,
            });
            console.log(res.data);

            if(res.data.success){
                setisApplied(true);
                const updateSingleJob ={...singleJob , applications:[...singleJob.applications , {applicant:user?._id}]}
                dispatch(setSingleJob(updateSingleJob)) // helps us to real time upddate 
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error) ;
            toast.error(res.response.data.message);
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-6">
            <div className="mx-auto max-w-4xl space-y-6 rounded-3xl border border-border bg-card/90 p-6 shadow-sm ring-1 ring-black/5">
                <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold">{singleJob?.title}</h1>
                        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                            {singleJob?.description}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="ghost" className="bg-amber-100 text-amber-800">{singleJob?.position}</Badge>
                        <Badge variant="ghost" className="bg-emerald-100 text-emerald-800">{singleJob?.jobType}</Badge>
                        <Badge variant="ghost" className="bg-emerald-100 text-emerald-800">{singleJob?.salary}</Badge>
                    </div>
                </header>

                <div className="flex flex-col gap-4 rounded-3xl border border-border bg-white/80 p-6 shadow-sm">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-1">
                            <h2 className="text-xl font-semibold">{singleJob?.description}</h2>
                            <p className="text-sm text-muted-foreground">
                                This position is ideal for a frontend engineer who loves building polished interfaces and stable, maintainable code.
                            </p>
                        </div>
                        <Button onClick={isApplied ? null : ApplyJobHandler}
                            className={`rounded-full px-5 py-2 text-sm font-medium transition ${isApplied ? 'bg-slate-600 text-white opacity-90 cursor-not-allowed' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
                            disabled={isApplied}
                        >
                            {isApplied ? 'Already applied' : 'Apply now'}
                        </Button>
                    </div>

                    <dl className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <dt className="text-sm font-medium text-slate-500">Role</dt>
                            <dd className="mt-1 text-base font-semibold text-slate-900">{singleJob?.title}</dd>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <dt className="text-sm font-medium text-slate-500">Location</dt>
                            <dd className="mt-1 text-base font-semibold text-slate-900">{singleJob?.location}</dd>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <dt className="text-sm font-medium text-slate-500">Experience</dt>
                            <dd className="mt-1 text-base font-semibold text-slate-900">{singleJob?.experienceLevel}</dd>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <dt className="text-sm font-medium text-slate-500">Salary</dt>
                            <dd className="mt-1 text-base font-semibold text-slate-900">{singleJob?.salary} LPA</dd>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <dt className="text-sm font-medium text-slate-500">Total Applicants</dt>
                            <dd className="mt-1 text-base font-semibold text-slate-900">{singleJob?.applications?.length}</dd>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <dt className="text-sm font-medium text-slate-500">Date Posted</dt>
                            <dd className="mt-1 text-base font-semibold text-slate-900">{singleJob?.createdAt?.split("T")[0]}</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    )
}

export default Jobdescription