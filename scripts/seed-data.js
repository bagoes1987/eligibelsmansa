const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const EXCEL_FILE = 'Master Nilai Kelas XII.xlsx';
const OUTPUT_FILE = path.join(__dirname, '../data/students.json');
const DATA_DIR = path.join(__dirname, '../data');

try {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR);
    }

    const workbook = XLSX.readFile(EXCEL_FILE);
    const sheetName = workbook.SheetNames[0]; // Assuming first sheet
    const sheet = workbook.Sheets[sheetName];

    // Convert to JSON
    const rawData = XLSX.utils.sheet_to_json(sheet, { raw: false });

    // Map to our schema
    const students = rawData.map((row) => {
        // Ensure NISN and NIS are treated as strings to avoid scientific notation or dropping leading zeros
        const nisn = String(row['NISN'] || '').trim();
        const nis = String(row['NIS'] || '').trim();

        return {
            id: nisn, // unique key
            nisn: nisn,
            nis: nis,
            name: row['NAMA'],
            class: row['KELAS'],
            isEligible: false, // Default: Not Eligible (until set by admin)
            snbpStatus: null, // null | 'proceed' | 'withdraw'
            reason: null, // reason if withdraw
        };
    }).filter(s => s.nisn && s.nis); // Filter out empty rows

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(students, null, 2));
    console.log(`Successfully seeded ${students.length} students to ${OUTPUT_FILE}`);

} catch (error) {
    console.error('Error seeding data:', error);
}
