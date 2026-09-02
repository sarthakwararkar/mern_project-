import React, { useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Loader2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'

const UpdateProfileDialog = ({open , setOpen}) => {
    const [loading , setLoading] = useState(false)
    const {user} = useSelector(store=>store.auth);
    const dispatch = useDispatch();

    const [input , setInput]= useState({
        fullname:user?.fullname,
        email:user?.email,
        phoneNumber:user?.phoneNumber,
        bio:user?.profile?.bio ,
        skills:user?.profile?.skills?.map(skill=>skill),
        file:user?.profile?.resume,
    })

    const changeEventHandler =(e) =>{
        setInput({...input , [e.target.name]:e.target.value})
    }

    const fileChangeHandler = (e) =>{
        const file = e.target.files?.[0]    
        setInput({...input, file})
    }

    const submitHandler= async (e)=>{
        e.preventDefault();
        console.log(input)

        const formData = new FormData();
        formData.append("fullname" , input.fullname);
        formData.append("email" , input.email);
        formData.append("phoneNumber" , input.phoneNumber);
        formData.append("bio" , input.bio);
        formData.append("skills" , input.skills);
        if(input.file){
        formData.append("file" , input.file);
        }

        try {
            setLoading(true);
            const res = await axios.post(`${USER_API_END_POINT}/profile/update` , formData,{
                headers:{
                    'Content-Type' :'multipart/form-data'
                },
                withCredentials:true
            });

            if(res.data.success){
                dispatch(setUser(res.data.user));
                toast.success(res.data.message) ;
            }
            
        } catch (error) {
            console.log(error) 
            toast.error(error.response.data.message)
        }
        finally{
            setLoading(false);
        }

        setOpen(false);
        console.log(input)

    }

  return (
    <div>
        <Dialog open={open} onOpenChange={setOpen} >
            <DialogContent onInteractOutside={() =>setOpen(false)}>
                <DialogHeader>
                    <DialogTitle>update profile</DialogTitle>
                </DialogHeader>
                <form onSubmit={submitHandler}>
                    <div>
                        <Label>Name</Label>
                        <Input
                        id="fullname"
                        name="fullname"
                        value={input.fullname}
                        onChange ={changeEventHandler}
                        className="col-span-3"
                        />
                    </div>
                     <div>
                        <Label>Email</Label>
                        <Input
                        id="email"
                        name="email"
                        value={input.email}
                        onChange ={changeEventHandler}
                        className="col-span-3"
                        />
                    </div> <div>
                        <Label>Number</Label>
                        <Input
                        id="Number"
                        name="phoneNumber"
                        value={input.phoneNumber}
                        onChange ={changeEventHandler}

                        className="col-span-3"
                        />
                    </div> <div>
                        <Label>Bio</Label>
                        <Input
                        id="bio"
                        name="bio"
                        value={input.bio}
                        onChange ={changeEventHandler}

                        className="col-span-3"
                        />
                    </div>
                    <div>
                        <Label>skills</Label>
                        <Input
                        id="skills"
                        name="skills"
                        value={input.skills}
                        className="col-span-3"
                        onChange ={changeEventHandler}

                        />
                    </div>
                    <div>
                        <Label>Resume</Label>
                        <Input
                        id="file"
                        name="file"
                        type="file"
                        onChange={fileChangeHandler}
                        accept="application/pdf"
                        className="col-span-3"
                        />
                    </div>
                    <DialogFooter>
                      {
              loading ?<Button className='w-full my-4'><Loader2 className='mr-2 h-4 w-4 animate-spin'/>Please wait</Button> : <Button type='submit' className='w-full my-4'>Update</Button>
                    }
                    </DialogFooter>
                   
                </form>
            </DialogContent>
        </Dialog>
    </div>
  )
}

export default UpdateProfileDialog