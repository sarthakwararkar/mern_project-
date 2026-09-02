import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'

const AppliedJobTable = () => {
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
                    {[1, 2, 3, 4].map((item, index) => (
                        <TableRow key={index} className="hover:bg-muted/10">
                            <TableCell>2026-07-25</TableCell>
                            <TableCell>Frontend Developer</TableCell>
                            <TableCell>TCS</TableCell>
                            <TableCell><Badge>Selected</Badge></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

export default AppliedJobTable