const express = require('express');

let Job;
let useMongoDB = false;

try {
  Job = require('../models/Job');
  useMongoDB = true;
} catch (e) {
  const db = require('../db');
  Job = db.jobs;
}

const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can post jobs' });
    }
    const { title, company, location, skills, salary, description, experience, type } = req.body;
    
    let job;
    if (useMongoDB) {
      job = new Job({
        title,
        company,
        location,
        skills,
        salary,
        description,
        experience,
        type,
        postedBy: req.user.userId,
      });
      await job.save();
    } else {
      job = await Job.create({
        title,
        company,
        location,
        skills,
        salary,
        description,
        experience,
        type,
        postedBy: req.user.userId,
      });
    }
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const { search, location, skills } = req.query;
    
    let jobs;
    if (useMongoDB) {
      let query = {};
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { company: { $regex: search, $options: 'i' } },
        ];
      }
      if (location) {
        query.location = { $regex: location, $options: 'i' };
      }
      jobs = await Job.find(query).populate('postedBy', 'name').sort({ createdAt: -1 });
    } else {
      let query = {};
      if (search || location) {
        query = { search, location };
      }
      jobs = await Job.find(query);
    }
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/my-jobs', auth, async (req, res) => {
  try {
    if (req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Access denied' });
    }
    let jobs;
    if (useMongoDB) {
      const Application = require('../models/Application');
      jobs = await Job.find({ postedBy: req.user.userId }).sort({ createdAt: -1 });
      jobs = await Promise.all(jobs.map(async (job) => {
        const count = await Application.countDocuments({ jobId: job._id });
        return { ...job.toObject(), applicationsCount: count };
      }));
    } else {
      jobs = await Job.find({ postedBy: req.user.userId });
    }
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    let job;
    if (useMongoDB) {
      job = await Job.findById(req.params.id).populate('postedBy', 'name email');
    } else {
      job = await Job.findById(req.params.id);
    }
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;