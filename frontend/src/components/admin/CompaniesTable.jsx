import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Edit2, MoreHorizontal } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'



const CompaniesTable = () => {
    
    const navigate = useNavigate()
    const { companies, searchcompanybytext } = useSelector(store => store.company)
    const filterCompany = companies.filter((company) => {
        if (!searchcompanybytext) {
            return true;
        }

        return company?.name?.toLowerCase().includes(searchcompanybytext.toLowerCase());
    });
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-4 py-4 sm:px-6">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">Your companies</h2>
                    <p className="text-sm text-slate-500">A quick snapshot of the companies you manage.</p>
                </div>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">Logo</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="w-[80px]">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filterCompany?.map((company) => (
                        <TableRow key={company._id} className="hover:bg-slate-50/70">
                            <TableCell>
                                <Avatar size="sm">
                                    <AvatarImage src={company.logo} alt={company.name} />
                                    <AvatarFallback>{company.name?.slice(0, 2).toUpperCase()}</AvatarFallback>
                                </Avatar>
                            </TableCell>
                            <TableCell className="font-medium text-slate-900">{company.name}</TableCell>
                            <TableCell className="text-slate-600">
                                {company.createdAt ? new Date(company.createdAt).toLocaleDateString() : '-'}
                            </TableCell>
                            <TableCell>
                                <Popover>
                                    <PopoverTrigger className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </PopoverTrigger>
                                    <PopoverContent className="w-36 p-2">
                                        <button onClick ={()=>navigate(`/admin/companies/${company._id}`)}className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-slate-700 transition hover:bg-slate-100">
                                            <Edit2 className="h-4 w-4" />
                                            <span>Edit</span>
                                        </button>
                                        <button onClick={() =>navigate(`/admin/jobs/${job._id}`)}>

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

export default CompaniesTable