import express from "express";
import isAutehnticated from "../middlewares/isAuthenticated.js";
import { applyJob, getApplicants, getAppliedJobs, updateStatus } from "../controllers/application.controller.js";

const router = express.Router();

router.route("/apply/:id").get(isAutehnticated , applyJob);
router.route("/get").get(isAutehnticated , getAppliedJobs);
router.route("/:id/applicants").get(isAutehnticated, getApplicants);
router.route("/status/:id/update").post(isAutehnticated , updateStatus);


export default router   