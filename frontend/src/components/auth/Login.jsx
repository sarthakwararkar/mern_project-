import axios from 'axios' ;
import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { USER_API_END_POINT } from '@/utils/constant';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setUser } from '@/redux/authSlice';
import { Loader2 } from 'lucide-react';


const Login = () => {
  const [input , setInput] =useState({
    email:"",
    password:"",
      role:"",
  })

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {loading} = useSelector(store=>store.auth)

  const changeEventHandler =(e) =>{
    setInput({...input , [e.target.name]:e.target.value})
  }

  
   const submitHandler = async (e) =>{
      e.preventDefault()

         try {
          dispatch(setLoading(true));
          const res = await axios.post(`${USER_API_END_POINT}/login` , input ,
            {headers:{
              "Content-Type":"application/json"
            },
            withCredentials:true,
          });
          if(res.data.success){
            dispatch(setUser(res.data.user));
            toast.success(res.data.message);
            console.log(res.data.user)
            navigate("/");
          }
         } catch (error) {
          console.log(error)
          toast.error(error.response?.data?.message || "Login failed")
         }
         finally{
          dispatch(setLoading(false));
         }
    }
  return (
    <div>
      <Navbar></Navbar>
      <div className='flex items-center justify-center max-w-7xl mx-auto'>
        <form onSubmit={submitHandler} className='w-1/2 border gray-200 rounded-md p-4 my-10'>
          <h1 className='font-b text-xl mb-5'>LOGIN</h1>
          
          <div className='flex gap-4 mb-5'>
            <Label>Email</Label>
            <Input type="text"
             value={input.email}
             name="email" 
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
                 checked={input.role=='student'}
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
                 checked={input.role=='recruiter'}
                 onChange={changeEventHandler}
                 className="cursor-pointer"
                 />
                <Label htmlFor="option-two">RECRUITER</Label>
              </div>
            </RadioGroup>
            {
              loading ?<Button className='w-full my-4'><Loader2 className='mr-2 h-4 w-4 animate-spin'/>Please wait</Button> : <Button type='submit' className='w-full my-4'>LogIn</Button>
            }
            
            <p className="text-sm text-center mt-2">
  dont have an account?{" "}
  <Link to="/signup" className="text-blue-600 hover:underline">
    signup  
  </Link>
</p>

          </div>
        </form>
      </div>
    </div>
  )
}

export default Login