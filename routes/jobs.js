const express = require("express");
const router = express.Router();

const Job = require("../models/Job");

// CREATE Job
router.post("/", async (req, res) => {
    try {
      const job = await Job.create(req.body);
      res.status(201).json({
        success: true,
        message: "Job created successfully",
        data: job
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  });
  
  // GET All Jobs with Query Parameters
  // Example:
  // /api/jobs?company=Google
  // /api/jobs?location=Bangalore
  // /api/jobs?type=Full-time
  // /api/jobs?company=Google&location=Bangalore
  
  router.get("/", async (req, res) => {
    try {
      const filter = {};
  
      if (req.query.company) {
        filter.company = req.query.company;
      }
  
      if (req.query.location) {
        filter.location = req.query.location;
      }
  
      if (req.query.type) {
        filter.type = req.query.type;
      }
  
      const jobs = await Job.find(filter);
  
      res.json({
        success: true,
        count: jobs.length,
        data: jobs
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  });
  
  // GET Single Job
  router.get("/:id", async (req, res) => {
    try {
      const job = await Job.findById(req.params.id);
  
      if (!job) {
        return res.status(404).json({
          success: false,
          message: "Job not found"
        });
      }
  
      res.json({
        success: true,
        data: job
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  });
  
  // UPDATE Job
  router.put("/:id", async (req, res) => {
    try {
      const updatedJob = await Job.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true
        }
      );
  
      if (!updatedJob) {
        return res.status(404).json({
          success: false,
          message: "Job not found"
        });
      }
  
      res.json({
        success: true,
        message: "Job updated successfully",
        data: updatedJob
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  });
  
  // DELETE Job
  router.delete("/:id", async (req, res) => {
    try {
      const deletedJob = await Job.findByIdAndDelete(req.params.id);
  
      if (!deletedJob) {
        return res.status(404).json({
          success: false,
          message: "Job not found"
        });
      }
  
      res.json({
        success: true,
        message: "Job deleted successfully"
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  });
module.exports = router;