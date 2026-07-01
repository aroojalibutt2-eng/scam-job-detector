const API_BASE_URL = 'http://localhost:5000/api';

export async function analyzeJob(jobData) {
  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(jobData)
  });

  if (!response.ok) {
    throw new Error('Analysis failed');
  }

  return response.json();
}
// Past reports fetch karne ke liye
export async function getReports() {
  const response = await fetch('http://localhost:5000/api/history');
  if (!response.ok) throw new Error('Failed to fetch history');
  return response.json();
}

// Report delete karne ke liye
export async function deleteReportFromDb(id) {
  const response = await fetch(`http://localhost:5000/api/history/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Failed to delete report');
  return response.json();
}