import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Button } from '../ui/button'
import { ArrowLeft, Building2, Globe2, ImagePlus, LoaderCircle, MapPin, Save } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { toast } from 'sonner'
import UseGetCompanyById from '@/hooks/UseGetCompanyById'

const CompanySetup = () => {

    const navigate = useNavigate();
    const params = useParams()
    UseGetCompanyById(params.id);
    const { singleCompany } = useSelector(store => store.company)
    const [loading, setLoading] = useState(false);

    const [input, setInput] = useState({
        name: "",
        description: "",
        website: "",
        location: "",
        file: null,
    })

    const changeEventHandler = (e) => {
        const { name, value } = e.target
        setInput((prevInput) => ({ ...prevInput, [name]: value }))
    }

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0]
        setInput((prevInput) => ({ ...prevInput, file }))
    }

    const submitHandler = async (e) => {
        e.preventDefault();

        console.log(input);
        const formData = new FormData();
        formData.append("name", input.name);
        formData.append("description", input.description);
        formData.append("website", input.website);
        formData.append("location", input.location);

        if (input.file) {
            formData.append("file", input.file);
        }

        try {

            setLoading(true)

            const res = await axios.put(`${COMPANY_API_END_POINT}/update/${params.id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            });

            if (res.data.success) {
                toast.success(res.data.message)
                navigate("/admin/companies")
            }

        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || "Unable to update company")
        }
        finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        if (!singleCompany) return;

        setInput({
            name: singleCompany.name || "",
            description: singleCompany.description || "",
            website: singleCompany.website || "",
            location: singleCompany.location || "",
            file: null,

        })
    }, [singleCompany])
    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_#fff7ed,_transparent_35%),_#f8fafc] text-slate-900">
            <Navbar />

            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => navigate('/admin/companies')}
                    className="mb-8 gap-2 px-0 text-slate-600 hover:bg-transparent hover:text-slate-950"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to companies
                </Button>

                <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <section className="space-y-5 lg:sticky lg:top-8">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                            <Building2 className="h-7 w-7" />
                        </div>
                        <div className="space-y-3">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">Company profile</p>
                            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Tell candidates who you are.</h1>
                            <p className="max-w-md text-base leading-7 text-slate-600">
                                Keep your company details clear and current so the right people can find and trust your job listings.
                            </p>
                        </div>
                        <div className="hidden border-l-2 border-orange-200 pl-4 text-sm leading-6 text-slate-500 sm:block">
                            A strong profile makes every open role feel more credible.
                        </div>
                    </section>

                    <form onSubmit={submitHandler} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-8">
                        <div className="mb-8 border-b border-slate-100 pb-6">
                            <h2 className="text-xl font-semibold text-slate-950">Company details</h2>
                            <p className="mt-1 text-sm text-slate-500">Update the information shown on your company profile.</p>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="company-name" className="text-sm font-medium text-slate-700">Company name</Label>
                                <Input id="company-name" type="text" name="name" value={input.name} onChange={changeEventHandler} className="h-11" />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="company-description" className="text-sm font-medium text-slate-700">Description</Label>
                                <Input id="company-description" type="text" name="description" value={input.description} onChange={changeEventHandler} placeholder="What does your company do?" className="h-11" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="company-website" className="flex items-center gap-2 text-sm font-medium text-slate-700"><Globe2 className="h-4 w-4 text-slate-400" />Website</Label>
                                <Input id="company-website" type="text" name="website" value={input.website} onChange={changeEventHandler} placeholder="https://example.com" className="h-11" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="company-location" className="flex items-center gap-2 text-sm font-medium text-slate-700"><MapPin className="h-4 w-4 text-slate-400" />Location</Label>
                                <Input id="company-location" type="text" name="location" value={input.location} onChange={changeEventHandler} placeholder="City, country" className="h-11" />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label htmlFor="company-logo" className="text-sm font-medium text-slate-700">Company logo</Label>
                                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 transition hover:border-orange-300 hover:bg-orange-50/40">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm"><ImagePlus className="h-5 w-5" /></div>
                                        <div className="min-w-0 flex-1">
                                            <Input id="company-logo" type="file" accept="image/*" onChange={changeFileHandler} className="h-auto cursor-pointer border-0 bg-transparent p-0 text-sm shadow-none file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-orange-600" />
                                            <p className="mt-1 text-xs text-slate-500">PNG, JPG or WEBP. Leave empty to keep the current logo.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">
                            <Button type="submit" disabled={loading} className="gap-2 bg-slate-950 px-5 hover:bg-orange-600">
                                {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                                {loading ? 'Saving...' : 'Save changes'}
                            </Button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default CompanySetup