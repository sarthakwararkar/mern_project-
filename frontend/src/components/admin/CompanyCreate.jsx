import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import axios from 'axios'
import { toast } from 'sonner'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { setSingleCompany } from '@/redux/companySlice'

const CompanyCreate = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [companyName, setCompanyName] = useState('')

  const registerNewCompany = async () => {
    if (!companyName.trim()) {
      toast.error('Please enter a company name before continuing.')
      return
    }

    try {
      const res = await axios.post(`${COMPANY_API_END_POINT}/register`, { companyName }, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true,
      })

      if (res?.data?.success) {
        dispatch(setSingleCompany(res.data.company))
        toast.success(res.data.message)
        const companyId = res?.data?.company?._id
        navigate(`/admin/companies/${companyId}`)
      }
    } catch (error) {
      console.log(error)
      toast.error('Unable to create company right now. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <div className="mx-auto flex max-w-3xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-sm ring-1 ring-black/5 sm:p-10">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Create company</p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Your company name</h1>
            <p className="text-sm text-slate-600">You can change this later once the profile is ready.</p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName" className="text-sm font-medium text-slate-700">Company name</Label>
              <Input
                id="companyName"
                type="text"
                value={companyName}
                placeholder="Google, Acme, etc."
                onChange={(e) => setCompanyName(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={() => navigate('/admin/companies')}>
                Cancel
              </Button>
              <Button onClick={registerNewCompany} disabled={!companyName.trim()}>
                Continue
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompanyCreate