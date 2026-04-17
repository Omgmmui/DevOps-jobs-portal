const express = require('express');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/:jobId', auth, async (req, res) => {
  try {
    if (req.user.role !== 'jobseeker') {
      return res.status(403).json({ message: 'Only job seekers can apply' });
    }

    const existing = await Application.findOne({
      userId: req.user.userId,
      jobId: req.params.jobId,
    });

    if (existing) {
      return res.status(400).json({ message: 'Already applied' });
    }

    const application = new Application({
      userId: req.user.userId,
      jobId: req.params.jobId,
    });

    await application.save();
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/my', auth, async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user.userId })
      .populate('jobId')
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/job/:jobId', auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const applications = await Application.find({ jobId: req.params.jobId })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id).populate('jobId');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.jobId.postedBy.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    application.status = status;
    await application.save();
    res.json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/stats', auth, async (req, res) => {
  try {
    const myJobs = await Job.find({ postedBy: req.user.userId });
    const jobIds = myJobs.map(j => j._id);

    const totalApplications = await Application.countDocuments({ jobId: { $in: jobIds } });
    const pending = await Application.countDocuments({ jobId: { $in: jobIds }, status: 'pending' });
    const accepted = await Application.countDocuments({ jobId: { $in: jobIds }, status: 'accepted' });
    const rejected = await Application.countDocuments({ jobId: { $in: jobIds }, status: 'rejected' });

    res.json({
      totalJobs: myJobs.length,
      totalApplications,
      pending,
      accepted,
      rejected,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;