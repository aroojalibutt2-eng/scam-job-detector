const mongoose = require('mongoose');

const ScamReportSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  jobTitle: { type: String, required: true },
  description: { type: String, required: true },
  redFlags: [String],
  reportedBy: { type: String, default: 'Anonymous' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ScamReport', ScamReportSchema);