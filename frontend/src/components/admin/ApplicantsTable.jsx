import React from 'react'
import { TableCaption, TableHeader, TableHead, TableRow, TableBody, TableCell, Table } from '../ui/table'

import { MoreHorizontal } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { useSearchParams } from 'react-router-dom'

import axios from 'axios'
import { APPLICATION_API_END_POINT } from '@/utils/constant'

const shortliststatus = ["accepted", "rejected"]

const ApplicantsTable = () => {
  const dispatch = useDispatch();
  const { applicants } = useSelector(store => store.application);

  const statusHandler = async (status, id) => {
    try {
      const res = await axios.post(`${APPLICATION_API_END_POINT}/status/${id}/update`, { status }, {
        withCredentials: true
      });
      if (res.data.success) {
        dispatch(setAllApplicants({
          ...applicants,
          applications: applicants.applications.map((app) =>
            app._id === id ? { ...app, status } : app
          ),
        }));
        toast.success(res.data.message);
      }


    } catch (error) {
      toast.error(error.response.data.message);
    }
  }
  return (
    <div>
      <Table>
        <TableCaption>
          recnetly applied users
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Fullname</TableHead>
            <TableHead>email</TableHead>
            <TableHead>contact</TableHead>
            <TableHead>resume</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {
            applicants && applicants?.applications?.map((item) => (
              <tr>
                <TableCell>{item.applicant?.fullname}</TableCell>
                <TableCell>{item.applicant?.email}</TableCell>
                <TableCell>{item.applicant?.phoneNumber}</TableCell>
                <TableCell>{item.applicant?.profile?.resume ? (
                  <a
                    href={item.applicant.profile.resume}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.applicant.profile.resumeOriginalname ||
                      item.applicant.profile.resumename ||
                      "View resume"}
                  </a>
                ) : (
                  "No resume uploaded"
                )}</TableCell>
                <TableCell>{item.createdAt}</TableCell>
                <TableCell>
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal />
                    </PopoverTrigger>
                    <PopoverContent>
                      {
                        shortliststatus.map((status, index) => {
                          return (
                            <button key ={status} onClick={() => statusHandler(status, item._id)}>
                              <span>{status}</span>
                            </button>
                          )
                        })
                      }
                    </PopoverContent>
                  </Popover>
                </TableCell>

              </tr>
            ))
          }

        </TableBody>


      </Table>
    </div>
  )
}

export default ApplicantsTable