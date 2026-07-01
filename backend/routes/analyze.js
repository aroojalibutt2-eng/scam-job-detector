const express = require('express');
const router = express.Router();
const ScamReport = require('../models/ScamReport');

router.post('/', async (req, res) => {
  const { jobDescription, companyName, jobTitle, reportedBy } = req.body;

  if (!jobDescription) {
    return res.status(400).json({ error: 'Job description is required' });
  }

  const prompt = `
You are a job-scam-detection assistant. Carefully read the job/internship description below and identify scam red flags.

Specifically check for these patterns:
- Asking for payment to issue a certificate or letter
- Selecting everyone without any proper screening (100% selection rate)
- Generic or outdated tasks that are reused across companies
- Vague company details, fake address, or no verifiable website
- Unrealistic salary or promises

Respond ONLY in the following JSON format, with no extra text:

{
  "riskLevel": "Low" | "Medium" | "High",
  "redFlags": ["flag1", "flag2", ...],
  "summary": "A 1-2 line summary explaining the verdict"
}

Job Description:
"""
${jobDescription}
"""
`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await response.json();
    let rawText = data.candidates[0].content.parts[0].text;
    rawText = rawText.replace(/```json|```/g, '').trim();

    const result = JSON.parse(rawText);

    // Save to MongoDB along with the AI result
    const newReport = new ScamReport({
      companyName: companyName || 'Not specified',
      jobTitle: jobTitle || 'Not specified',
      description: jobDescription,
      redFlags: result.redFlags,
      reportedBy: reportedBy || 'Anonymous'
    });

    await newReport.save();

    // Send back AI result plus the saved report's id
    res.json({ ...result, savedReportId: newReport._id });

  } catch (err) {
    console.error('Gemini error:', err);
    res.status(500).json({ error: 'Analysis failed, please try again' });
  }
});

module.exports = router;