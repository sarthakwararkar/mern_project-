import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {
    const {allAppliedJobs} = useSelector(store =>store.job) ;   
    return (
        <div className="overflow-x-auto rounded-3xl border border-border bg-white/80 p-2 shadow-sm ring-1 ring-black/5">
            <Table className="min-w-full">
                <TableCaption>List of applied jobs</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-left">Date</TableHead>
                        <TableHead className="text-left">Job Role</TableHead>
                        <TableHead className="text-left">Company</TableHead>
                        <TableHead className="text-left">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {allAppliedJobs.length >= 0 && allAppliedJobs.map((item, index) => (
                        <TableRow key={item._id} className="hover:bg-muted/10">
                            <TableCell>{item.createdAt}</TableCell>
                            <TableCell>{item.job.title}</TableCell>
                            <TableCell>{item.job.company.name}</TableCell>
                            <TableCell><Badge>{item.status}</Badge></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

export default AppliedJobTable