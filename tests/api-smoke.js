// Run the app first, then execute: npm run test:smoke
const base = process.env.AEROPASS_URL || 'http://localhost:3000';
(async () => {
  const response = await fetch(base + '/api/health');
  const data = await response.json();
  if (!response.ok || data.ok !== true) {
    console.error('Health check failed:', data);
    process.exit(1);
  }
  console.log('PASS: AeroPass health endpoint responded successfully.');
})().catch(error => {
  console.error('Smoke test failed:', error.message);
  process.exit(1);
});
