import React from 'react'
import Navbar from './shared/Navbar'
import Job from './Job'
import { useSelector } from 'react-redux'
import UseGetAllJobs from '@/hooks/UseGetAllJobs'

const randomJobs = [1, 2, 3]

const Browse = () => {
    UseGetAllJobs();
    const { allJobs } = useSelector(store => store.job);
    return (
        <div>
            <Navbar />
            <div>
                <h1>search results  ({allJobs.length})</h1>
                {
                    allJobs.map((item, index) => {
                        return (
                            <Job key={item._id} job={item} />
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Browse