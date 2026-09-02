import { populate } from "dotenv";
import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js";

export const applyJob = async (req, res) => {
    try {
        const userid = req.id;
        const jobid = req.params.id;

        if (!jobid) {
            return res.status(400).json({
                message: "job id is required",
                sucess: false
            });
        }

        const existingApplication = await Application.findOne({job:jobid , applicant:userid})

        if(existingApplication){
            return res.status(400).json({
                message:"you already applied for this job ngs",
                success:false 
            })
        }

        const job = await Job.findById(jobid);

        if(!job){
            return res.status(400).json({
                message:"job doesnt exist",
                success:false
            })
        }

        const newApplication = await Application.create({
            job:jobid,
            applicant:userid
        })

        job.applications.push(newApplication._id);
        await job.save();

        return res.status(201).json({
            message:"job applied successfully",
            success:true 
        })
    } catch (error) {
        console.log(error)
    }
}

export const getAppliedJobs = async (req , res) =>{
    try {
        const userId = req.id ;
        const application = await Application.find({applicant:userId}).sort({createdAt:-1}).populate({
            path:'job',
            options:{sort:{createdAt:-1}},
            populate:{
                path:'company',
                options:{sort:{createdAt:-1}},
            }
        });

        if(!application){
            return res.status(404).json({
                message:"application not found",
                success:true
            })
        }

        return res.status(200).json({
            application,
            success:true ,
        })
    } catch (error) {
        console.log(error)
    }
}

export const getApplicants = async (req , res) =>{
    try {
        const jobId = req.params.id
        const job = await Job.findById(jobId).populate({
            path:'applications',
            options:{sort:{createdAt:-1}},
            populate:{
                path:'applicant'
            }
        });

        if(!job){
            return res.status(404).json({
                message:"job not found",
                success:false
            })
        }

        return res.status(200).json({
            job ,
            success:true,
        })
    } catch (error) {
        console.log(error);
    }
}

export const updateStatus = async (req , res) =>{
    try {
        const {status} = req.body ;
        const applicationId = req.params.id ;
        if(!status){
            return res.status(400).json({
                message:'status is required',
                success:false,
            })
        }

        // finding application  by application Id 

        const application= await Application.findOne({_id:applicationId});

        if(!application){
            return res.status(404).json({
                message:"application not found",
                success:false,
            })
        }

        application.status = status.toLowerCase();
        await application.save();

        return res.status(200).json({
            message:"status updated successfully",
            success:true,
        })
    } catch (error) {
        console.log(error);
    }
}