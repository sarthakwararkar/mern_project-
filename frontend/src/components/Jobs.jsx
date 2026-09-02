import React from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job'
import { useSelector } from 'react-redux'

const Jobarray = [1, 2, 3, 4, , 5, 6, 7, 8]

const Jobs = () => {
    const {allJobs} = useSelector(store=>store.job);
    return (
        <div>
            <Navbar />
            <div style={{ padding: '16px' }}>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <div style={{ width: 280 }}>
                        <FilterCard />
                    </div>
                    <div style={{ flex: 1 }}>{
                        allJobs.length <= 0 ? <span>No jobs available </span> :
                            (
                                <div className='flex-1 h-[88vh] overflow-y-auto pb-5'>
                                    <div className='grid grid-cols-3 gap-4'>
                                        {
                                            allJobs.map((job, index) => (
                                                <div>
                                                    <Job key={job._id} job={job}/>
                                                </div>
                                            ))
                                        }
                                    </div>

                                </div>
                            )
                    }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Jobs