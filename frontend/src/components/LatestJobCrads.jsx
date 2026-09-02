import React from 'react'
import { Badge } from './ui/badge'

const LatestJobCrads = ({job}) => {
    return (
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)', minHeight: '220px' }}>
            <div style={{ marginBottom: '12px' }}>
                <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>{job?.company?.name}</h1>
                <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '14px' }}>Remote • 2 days ago</p>
            </div>

            <div style={{ marginBottom: '16px' }}>
                <h1 style={{ margin: '0 0 8px', fontSize: '16px', fontWeight: 600, color: '#334155' }}>{job?.title}</h1>
                <p style={{ margin: 0, color: '#475569', fontSize: '14px', lineHeight: 1.5 }}>
                    {job?.description}
                </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Badge variant="ghost" style={{ backgroundColor: '#fef3c7', color: '#92400e' }}>{job?.position}</Badge>
                <Badge variant="ghost" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>{job?.jobType}</Badge>
                <Badge variant="ghost" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>{job?.salary}</Badge>
            </div>
        </div>
    )
}

export default LatestJobCrads