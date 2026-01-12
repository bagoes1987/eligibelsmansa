const XLSX = require('xlsx');

try {
  const workbook = XLSX.readFile('Master Nilai Kelas XII.xlsx');
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  
  // Read first few rows just to see headers
  const data = XLSX.utils.sheet_to_json(sheet, { header: 1, limit: 10 });
  
  console.log("Sheet Name:", sheetName);
  console.log("Headers (Row 0):", data[0]);
  console.log("Sample Row (Row 1):", data[1]);
  console.log("Sample Row (Row 2):", data[2]);
} catch (error) {
  console.error("Error reading file:", error.message);
}
