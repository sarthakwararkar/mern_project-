import React, { useState } from 'react'
import axios from 'axios'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'

const Signup = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: "",

  })

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector(store => store.auth )

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
  }

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  }
  const submitHandler = async (e) => {
    e.preventDefault()
    const formData = new FormData();
    formData.append("fullname", input.fullname)
    formData.append("email", input.email)
    formData.append("phoneNumber", input.phoneNumber)
    formData.append("password", input.password)
    formData.append("role", input.role)
    if (input.file) {
      formData.append("file", input.file)
    }

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          },
          withCredentials: true,
        });
      if (res.data.success) {
        toast.success(res.data.message)
        navigate("/login");
      }


    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || "Signup failed")

    }
    finally {
      dispatch(setLoading(false))
    }
  }
  return (
    <div>
      <Navbar></Navbar>
      <div className='flex items-center justify-center max-w-7xl mx-auto'>
        <form onSubmit={submitHandler} className='w-1/2 border gray-200 rounded-md p-4 my-10'>
          <h1 className='font-b text-xl mb-5'>Signup</h1>
          <div className='flex gap-4 mb-5'>
            <Label>Full name</Label>
            <Input type="text"
              value={input.fullname}
              name="fullname"
              onChange={changeEventHandler}
              placeholder="patel" />
          </div>
          <div className='flex gap-4 mb-5'>
            <Label>Email</Label>
            <Input type="text"
              value={input.email}
              name="email"
              onChange={changeEventHandler} placeholder="patel" />
          </div><div className='flex gap-4 mb-5'>
            <Label>Phone number</Label>
            <Input type="text"
              value={input.phoneNumber}
              name="phoneNumber"
              onChange={changeEventHandler}
              placeholder="patel" />
          </div><div className='flex gap-4 mb-5'>
            <Label>Password</Label>
            <Input type="text"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
              placeholder="patel" />
          </div>
          <div >
            <RadioGroup className='flex items-center justify-between mb-5'>
              <div className="flex items-center gap-3">
                <Input
                  type="radio"
                  name="role"
                  value="student"
                  checked={input.role == 'student'}
                  onChange={changeEventHandler}
                  className="cursor-pointer"
                />
                <Label htmlFor="option-one">STUDENT</Label>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={input.role == 'recruiter'}
                  onChange={changeEventHandler}
                  className="cursor-pointer"
                />
                <Label htmlFor="option-two">RECRUITER</Label>
              </div>
            </RadioGroup>
            <div className='flex gap-2 items-center mb-5'>
              <Label>Profile</Label>
              <Input
                accept="image/*"
                type="file"
                onChange={changeFileHandler}
                className='cursor-pointer ' />

            </div>
            {
              loading ? <Button className='w-full my-4'><Loader2 className='mr-2 h-4 w-4 animate-spin' />Please wait</Button> : <Button type='submit' className='w-full my-4'>signup</Button>
            }
            <p className="text-sm text-center mt-2">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 hover:underline">
                Login
              </Link>
            </p>

          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup