import React from 'react'
import LatestJobCrads from './LatestJobCrads'
import { useSelector } from 'react-redux'

const randomJobs = [1, 2, 3, 4, 5, 6, 7, 8]

const LatestJobs = () => {
    const {allJobs} = useSelector(store=>store.job);
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
            <h1 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 700, color: '#0f172a', marginBottom: '24px' }}>LATEST JOBS</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '16px' }}>
                {
                    allJobs.length !=0 ? allJobs.slice(0, 6).map((job, index) =>
                        <LatestJobCrads key={job._id} job={job}/>
                    ) :<span>NO JOBS BRUH </span>
                }
            </div>
        </div>
    )
}

export default LatestJobs