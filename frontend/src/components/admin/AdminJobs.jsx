import React, { useEffect } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import CompaniesTable from './CompaniesTable'
import { useNavigate } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import axios from 'axios'
import { toast } from 'sonner'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { useDispatch } from 'react-redux'
import { setCompanies, setsearchcompanybytext } from '@/redux/companySlice'
import AdminJobsTable from './AdminJobsTable'
import { setsearchJobBytext } from '@/redux/jobSlice'

const AdminJobs = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()


    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_END_POINT}/get`, { withCredentials: true })
                if (res.data.success) dispatch(setCompanies(res.data.companies))
            } catch (error) {
                toast.error(error.response?.data?.message || 'Unable to load companies')
            }
        }

        fetchCompanies()
    }, [dispatch])

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Navbar />
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
                <section className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm ring-1 ring-black/5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Admin workspace</p>
                            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Companies</h1>
                            <p className="mt-2 max-w-2xl text-sm text-slate-600">
                                Manage your company profiles, keep names consistent, and create new entries with a few clicks.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <label className="relative block min-w-[240px]">
                                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    onChange={(e) => dispatch(setsearchJobBytext(e.target.value))}
                                    placeholder="Filter by name" className="pl-9" />
                            </label>
                            <Button onClick={() => navigate('/admin/jobs/create')} className="gap-2">
                                <Plus className="h-4 w-4" />
                                New jobs
                            </Button>
                        </div>
                    </div>
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
                    <AdminJobsTable/> 
                </section>
            </div>
        </div>
    )
}

export default AdminJobs