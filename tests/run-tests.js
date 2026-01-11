const ReportService = require('../src/services/ReportService');

async function runTests() {
  console.log('🧪 Running Infinite Loop Detection Tests...\n');
  
  let passed = 0;
  let failed = 0;
  
  // Test 1: Daily report should complete in reasonable time
  console.log('Test 1: Daily report generation (7 days)');
  {
    const service = new ReportService();
    const startTime = Date.now();
    
    try {
      const report = service.generateReport('2024-01-01', '2024-01-07');
      const endTime = Date.now();
      const duration = endTime - startTime;
      
      if (report.length === 7 && duration < 1000) {
        console.log(`✅ PASS: Generated ${report.length} days in ${duration}ms\n`);
        passed++;
      } else {
        console.log(`❌ FAIL: Expected 7 days, got ${report.length}`);
        console.log(`   Duration: ${duration}ms\n`);
        failed++;
      }
    } catch (error) {
      console.log('❌ FAIL: Infinite loop detected');
      console.log(`   Error: ${error.message}\n`);
      failed++;
    }
  }
  
  // Test 2: Monthly report should work
  console.log('Test 2: Monthly report generation (31 days)');
  {
    const service = new ReportService();
    
    try {
      const report = service.generateReport('2024-01-01', '2024-01-31');
      
      if (report.length === 31) {
        console.log(`✅ PASS: Generated ${report.length} days\n`);
        passed++;
      } else {
        console.log(`❌ FAIL: Expected 31 days, got ${report.length}\n`);
        failed++;
      }
    } catch (error) {
      console.log('❌ FAIL: Infinite loop in monthly report');
      console.log(`   Error: ${error.message}\n`);
      failed++;
    }
  }
  
  // Test 3: Weekly report should complete
  console.log('Test 3: Weekly report generation (4 weeks)');
  {
    const service = new ReportService();
    
    try {
      const report = service.generateWeeklyReport('2024-01-01');
      
      if (report.length === 4) {
        console.log(`✅ PASS: Generated ${report.length} weeks\n`);
        passed++;
      } else {
        console.log(`❌ FAIL: Expected 4 weeks, got ${report.length}\n`);
        failed++;
      }
    } catch (error) {
      console.log('❌ FAIL: Infinite loop in weekly report');
      console.log(`   Error: ${error.message}\n`);
      failed++;
    }
  }
  
  console.log(`📊 Results: ${passed}/3 tests passed`);
  
  if (failed > 0) {
    console.log('\n💡 Hint: Check loop variables - are they being incremented?');
    console.log('   Look for: while loops where the condition never becomes false');
    console.log('   Common issues: forgetting to increment counters or dates');
    process.exit(1);
  } else {
    console.log('\n🎉 All tests passed! Great job fixing the infinite loops!');
    process.exit(0);
  }
}

runTests();
