import React from 'react'
import { Button } from './ui/button'
import { Bookmark, Link } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'
import { mongo } from 'globals'

const Job = ({ job }) => {
    const navigate = useNavigate()
    // const jobid="bidjjLANDincsaxma"

    const dayago = (mongodbTime) => {
        if (!mongodbTime) return 0

        const createdAT = new Date(mongodbTime)
        if (Number.isNaN(createdAT.getTime())) return 0

        const diffMs = Date.now() - createdAT.getTime()
        return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)))
    }

    const daysAgo = dayago(job?.createdAt)

    return (
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '18px', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)', marginBottom: '12px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>{daysAgo === 0 ? "Today" : `${daysAgo} days ago`}</p>
                <Button variant="outline" className='rounded-full' style={{ borderColor: '#cbd5e1', padding: '8px' }}>
                    <Bookmark size={16} />
                </Button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Button className='p-6' variant="outline" size="icon" style={{ borderRadius: '14px', padding: '12px' }}>
                    <Avatar>
                        <AvatarImage src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6U4pRN-hmnCKRp5bBpsxjHfbbutWDEgFRUo0YrTP2ag&s=10"></AvatarImage>
                    </Avatar>
                </Button>
                <div>
                    <h1 style={{ margin: '0 0 4px', fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>{job?.company?.name}</h1>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>{job?.location}</p>
                </div>
            </div>
            <div>
                <h2>
                    {job?.title}
                </h2>
                <p>{job?.description} </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Badge variant="ghost" style={{ backgroundColor: '#fef3c7', color: '#92400e' }}>{job?.position}</Badge>
                <Badge variant="ghost" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>{job?.jobType}</Badge>
                <Badge variant="ghost" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>{job?.salary}</Badge>

            </div>
            <div>
                <Button onClick={() => navigate(`/description/${job._id}`)}>
                    Details
                </Button>
                <Button>
                    Save for later
                </Button>
                <Button>
                    Apply
                </Button>
            </div>

        </div>
    )
}

export default Job