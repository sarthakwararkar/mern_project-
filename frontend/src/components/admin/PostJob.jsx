import { useEffect, useState } from 'react'
import axios from 'axios'
import { ArrowLeft, BriefcaseBusiness, LoaderCircle, Send } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import Navbar from '../shared/Navbar'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { COMPANY_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant'

const initialForm = {
  title: '',
  description: '',
  requirements: '',
  salary: '',
  location: '',
  jobType: '',
  experience: '',
  position: '',
  companyId: '',
}

const PostJob = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [companies, setCompanies] = useState([])
  const [loadingCompanies, setLoadingCompanies] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let isMounted = true

    const fetchCompanies = async () => {
      try {
        const res = await axios.get(`${COMPANY_API_END_POINT}/get`, {
          withCredentials: true,
        })

        if (res.data.success && isMounted) {
          setCompanies(res.data.companies || [])
        }
      } catch (error) {
        if (isMounted) {
          toast.error(error.response?.data?.message || 'Unable to load your companies.')
        }
      } finally {
        if (isMounted) {
          setLoadingCompanies(false)
        }
      }
    }

    fetchCompanies()

    return () => {
      isMounted = false
    }
  }, [])

  const changeHandler = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  const submitHandler = async (event) => {
    event.preventDefault()

    const requirements = form.requirements
      .split(/\r?\n|,/)
      .map((requirement) => requirement.trim())
      .filter(Boolean)

    if (requirements.length === 0) {
      toast.error('Add at least one job requirement.')
      return
    }

    setSubmitting(true)

    try {
      const res = await axios.post(
        `${JOB_API_END_POINT}/post`,
        {
          ...form,
          requirements,
          salary: Number(form.salary),
          experience: Number(form.experience),
          position: Number(form.position),
        },
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true,
        },
      )

      if (res.data.success) {
        toast.success(res.data.message || 'Job created successfully.')
        navigate('/admin/jobs')
      } else {
        toast.error(res.data.message || 'Unable to create the job.')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to create the job. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Button
          type="button"
          variant="ghost"
          onClick={() => navigate('/admin/jobs')}
          className="mb-6 gap-2 px-0 text-slate-600 hover:bg-transparent hover:text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to jobs
        </Button>

        <section className="mb-6 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
            <BriefcaseBusiness className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-600">Admin workspace</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">Post a new job</h1>
            <p className="mt-2 text-sm text-slate-600">Add the role details candidates need to apply.</p>
          </div>
        </section>

        <form onSubmit={submitHandler} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="title">Job title</Label>
              <Input id="title" name="title" value={form.title} onChange={changeHandler} placeholder="Frontend Developer" required />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={changeHandler}
                placeholder="Describe the role and what the successful candidate will do."
                required
                rows={4}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="requirements">Requirements</Label>
              <textarea
                id="requirements"
                name="requirements"
                value={form.requirements}
                onChange={changeHandler}
                placeholder={'Add one requirement per line, or separate them with commas.\nExample: React experience, JavaScript fundamentals'}
                required
                rows={4}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyId">Company</Label>
              <select
                id="companyId"
                name="companyId"
                value={form.companyId}
                onChange={changeHandler}
                required
                disabled={loadingCompanies || companies.length === 0}
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <option value="">
                  {loadingCompanies ? 'Loading companies...' : companies.length ? 'Select a company' : 'No companies available'}
                </option>
                {companies.map((company) => (
                  <option key={company._id} value={company._id}>
                    {company.name}
                  </option>
                ))}
              </select>
              {!loadingCompanies && companies.length === 0 && (
                <p className="text-xs text-slate-500">Create a company profile before posting a job.</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" value={form.location} onChange={changeHandler} placeholder="Mumbai, India" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobType">Job type</Label>
              <select
                id="jobType"
                name="jobType"
                value={form.jobType}
                onChange={changeHandler}
                required
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="">Select a job type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="salary">Annual salary (₹)</Label>
              <Input id="salary" name="salary" type="number" min="0" value={form.salary} onChange={changeHandler} placeholder="600000" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience">Experience (years)</Label>
              <Input id="experience" name="experience" type="number" min="0" value={form.experience} onChange={changeHandler} placeholder="2" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="position">Number of openings</Label>
              <Input id="position" name="position" type="number" min="1" value={form.position} onChange={changeHandler} placeholder="1" required />
            </div>
          </div>

          <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">
            <Button type="submit" disabled={submitting || loadingCompanies || companies.length === 0} className="gap-2">
              {submitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {submitting ? 'Creating job...' : 'Create job'}
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default PostJob
