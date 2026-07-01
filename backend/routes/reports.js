const express = require('express');
const router = express.Router();
const ScamReport = require('../models/ScamReport');

// Naya scam report save karna
router.post('/', async (req, res) => {
  try {
    const newReport = new ScamReport(req.body);
    const savedReport = await newReport.save();
    res.status(201).json(savedReport);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sare reports fetch karna
router.get('/', async (req, res) => {
  try {
    const reports = await ScamReport.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Report delete karna
router.delete('/:id', async (req, res) => {
  try {
    await ScamReport.findByIdAndDelete(req.params.id);
    res.json({ message: 'Report deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;