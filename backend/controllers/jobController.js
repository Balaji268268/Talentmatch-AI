const Job = require('../models/Job');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({}).sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a job
// @route   POST /api/jobs
// @access  Public (should be protected in real world)
const createJob = async (req, res) => {
    try {
        const { title, description, company, location, department, salary, type } = req.body;
        
        const job = new Job({
            title,
            description,
            company,
            location,
            department,
            salary,
            type: type || 'Full-time',
            status: 'Active'
        });

        const createdJob = await job.save();
        res.status(201).json(createdJob);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getJobs, createJob };
