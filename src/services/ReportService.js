/**
 * Report Service
 * 
 * BUG: Bu serviste sonsuz döngü hatası var.
 * Görevi: Döngü hatasını bulun ve düzeltin.
 */

class ReportService {
  constructor() {
    this.processedDates = [];
    this.maxIterations = 1000; // Safety limit for detection
  }
  
  generateReport(startDate, endDate) {
    console.log(`Generating report from ${startDate} to ${endDate}`);
    
    const data = [];
    let currentDate = new Date(startDate);
    const end = new Date(endDate);
    let iterations = 0;
    
    // BUG: Sonsuz döngü! currentDate hiç artmıyor
    while (currentDate <= end) {
      iterations++;
      
      // Safety check to prevent actual infinite loop
      if (iterations > this.maxIterations) {
        throw new Error('Infinite loop detected! Too many iterations.');
      }
      
      this.processedDates.push(new Date(currentDate));
      
      // Process data for this date
      data.push({
        date: currentDate.toISOString().split('T')[0],
        value: Math.floor(Math.random() * 100)
      });
      
      // BUG: Tarih artırılmıyor! Bu satır eksik veya yanlış
      // currentDate.setDate(currentDate.getDate() + 1);  // Bu satır yok!
      
      // Yanlış: Yeni bir Date objesi oluşturuluyor ama currentDate değişmiyor
      new Date(currentDate.getTime() + 24 * 60 * 60 * 1000);
    }
    
    return data;
  }
  
  generateWeeklyReport(startDate) {
    const data = [];
    let week = 0;
    const maxWeeks = 4;
    
    // BUG: week değişkeni hiç artmıyor
    while (week < maxWeeks) {
      data.push({
        week: week + 1,
        startDate: new Date(startDate),
        sales: Math.floor(Math.random() * 10000)
      });
      
      // BUG: week++ unutulmuş!
      // week++;
      
      // Safety check
      if (data.length > 100) {
        throw new Error('Infinite loop detected in weekly report!');
      }
    }
    
    return data;
  }
  
  getProcessedCount() {
    return this.processedDates.length;
  }
}

module.exports = ReportService;
