import express from "express";
import isAutehnticated from "../middlewares/isAuthenticated.js";
import { getAdminJobs, getAllJobs, getJobById, postJob } from "../controllers/job.controller.js";

const router= express.Router()

router.route("/post").post(isAutehnticated ,postJob);
router.route("/get").get(isAutehnticated ,getAllJobs);
router.route("/getadminjobs").get(isAutehnticated , getAdminJobs);
router.route("/get/:id").get(isAutehnticated, getJobById);

export default router   