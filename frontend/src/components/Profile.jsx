import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'
import UseGetAppliedJobs from '@/hooks/UseGetAppliedJobs'

const skills = ['Java', 'React', 'Node.js']
const isResume = true


const Profile = () => {
  UseGetAppliedJobs() ;
    const [open , setOpen] = useState(false);
    const {user} = useSelector(store=>store.auth)
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-6xl space-y-8 px-4 pb-10 pt-6 sm:px-6">
        <section className="rounded-3xl border border-border bg-card/80 p-6 shadow-sm ring-1 ring-black/5">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="h-24 w-24 overflow-hidden rounded-full border border-border bg-muted/10">
                <Avatar>
                  <AvatarImage src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6U4pRN-hmnCKRp5bBpsxjHfbbutWDEgFRUo0YrTP2ag&s=10" />
                </Avatar>
              </div>
              <div>
                <h1 className="text-3xl font-semibold">{user?.fullname}</h1>
                <p className="max-w-xl text-sm text-muted-foreground">
                  Full-stack developer with a focus on clean UI, fast workflows, and quality results.
                  {user?.profile?.bio}
                </p>
              </div>
            </div>

            <Button onClick ={() => setOpen(true)} className="h-11 w-11 rounded-full p-0 text-slate-900 shadow-sm" aria-label="Edit profile">
              <Pen className="h-5 w-5" />
            </Button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4" />
              <span>{user?.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Contact className="h-4 w-4" />
              <p>{user?.phoneNumber}</p>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="mb-3 text-lg font-medium">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {user?.profile?.skills.length !== 0 ? user?.profile?.skills.map((item, index) => (
                <Badge key={index}>{item}</Badge>
              )) : (
                <span className="text-muted-foreground">NA</span>
              )}
            </div>
          </div>

          <div className="mt-6">
            <h2 className="mb-2 text-lg font-medium">Resume</h2>
            {isResume ? (
              <a target="_blank" rel="noreferrer" href={user?.profile?.resume} className="text-primary underline transition-colors hover:text-primary/80">
                View resume
              </a>
            ) : (
              <span className="text-muted-foreground">NA</span>
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-card/80 p-6 shadow-sm ring-1 ring-black/5">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-2xl font-semibold">Applied Jobs</h1>
            <span className="text-sm text-muted-foreground">Recent applications</span>
          </div>
          <AppliedJobTable />
          <UpdateProfileDialog open={open} setOpen={setOpen}/>
        </section>
      </main>
    </div>
  )
}

export default Profile
