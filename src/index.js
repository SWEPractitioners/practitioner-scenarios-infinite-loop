const ReportService = require('./services/ReportService');

async function main() {
  const service = new ReportService();
  
  console.log('Generating daily report...\n');
  
  try {
    const report = service.generateReport('2024-01-01', '2024-01-07');
    console.log('Report generated successfully!');
    console.log('Days processed:', report.length);
  } catch (error) {
    console.error('Error:', error.message);
    console.log('\n⚠️ The report generation has an infinite loop bug!');
  }
}

main();
