import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Edit2, MoreHorizontal } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import UseGetAllAdminJobs from '@/hooks/UseGetAllAdminJobs'



const AdminJobsTable = () => {

    const navigate = useNavigate()
    UseGetAllAdminJobs()

    const { allAdminJobs = [], searchJobBytext } = useSelector(store => store.job)
    const filterJob = allAdminJobs.filter((job) => {
        if (!searchJobBytext) {
            return true;
        }

        return job?.title?.toLowerCase().includes(searchJobBytext.toLowerCase());
    });
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-4 py-4 sm:px-6">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">Your Jobs</h2>
                    <p className="text-sm text-slate-500">A quick snapshot of the jobs you posted.</p>
                </div>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Position</TableHead>
                        <TableHead>Experience</TableHead>
                        <TableHead>Salary</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="w-[80px]">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filterJob?.map((job) => (
                        <TableRow key={job._id} className="hover:bg-slate-50/70">
                            <TableCell className="font-medium text-slate-900">{job.title}</TableCell>
                            <TableCell className="text-slate-600">{job.position} roles</TableCell>
                            <TableCell className="text-slate-600">{job.experience} yrs</TableCell>
                            <TableCell className="text-slate-600">₹{job.salary}</TableCell>
                            <TableCell className="text-slate-600">
                                {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : '-'}
                            </TableCell>
                            <TableCell>
                                <Popover>
                                    <PopoverTrigger className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </PopoverTrigger>
                                    <PopoverContent className="w-36 p-2">
                                        <button onClick={() => navigate(`/admin/jobs/${job._id}`)} className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-slate-700 transition hover:bg-slate-100">
                                            <Edit2 className="h-4 w-4" />
                                            <span>Edit</span>
                                        </button>
                                        <button onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}>
                                            applicants
                                        </button>
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

export default AdminJobsTable