const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/students.json');
const OUTPUT_FILE = path.join(__dirname, '../seed.sql');

function generateSQL() {
    try {
        const rawData = fs.readFileSync(DATA_FILE, 'utf8');
        const students = JSON.parse(rawData);

        let sql = `-- 1. Create Table (if not exists)
CREATE TABLE IF NOT EXISTS "Student" (
    "id" TEXT NOT NULL,
    "nisn" TEXT NOT NULL,
    "nis" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "class" TEXT NOT NULL,
    "isEligible" BOOLEAN NOT NULL DEFAULT false,
    "snbpStatus" TEXT,
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Student_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Student_nisn_key" ON "Student"("nisn");

-- 2. Clear existing data (optional, careful!)
-- TRUNCATE TABLE "Student";

-- 3. Insert Data
INSERT INTO "Student" ("id", "nisn", "nis", "name", "class", "isEligible", "snbpStatus", "reason", "updatedAt") VALUES
`;

        const values = students.map(student => {
            // Escape single quotes in names (e.g., O'Connor)
            const safeName = student.name.replace(/'/g, "''");
            const safeReason = student.reason ? `'${student.reason.replace(/'/g, "''")}'` : 'NULL';
            const safeStatus = student.snbpStatus ? `'${student.snbpStatus}'` : 'NULL';

            return `('${crypto.randomUUID()}', '${student.nisn}', '${student.nis}', '${safeName}', '${student.class}', ${student.isEligible}, ${safeStatus}, ${safeReason}, NOW())`;
        });

        sql += values.join(',\n') + ';';

        fs.writeFileSync(OUTPUT_FILE, sql);
        console.log(`✅ Success! SQL file generated at: ${OUTPUT_FILE}`);
        console.log(`Total students: ${students.length}`);

    } catch (error) {
        console.error('Error generating SQL:', error);
    }
}

// Simple UUID generator for Node < 19 if crypto.randomUUID isn't available, 
// but modern Node has it. Fallback just in case.
const crypto = require('crypto');
if (!crypto.randomUUID) {
    crypto.randomUUID = () => {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    };
}

generateSQL();
