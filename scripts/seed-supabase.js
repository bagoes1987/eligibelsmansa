const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();
const DB_PATH = path.join(__dirname, '../data/students.json');

async function main() {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        const students = JSON.parse(data);

        console.log(`Found ${students.length} students in JSON.`);

        // Batch insert is faster
        // Prisma createMany is supported in Postgres
        await prisma.student.createMany({
            data: students.map(s => ({
                nisn: s.nisn,
                nis: s.nis,
                name: s.name,
                class: s.class,
                isEligible: s.isEligible,
                snbpStatus: s.snbpStatus,
                reason: s.reason
            })),
            skipDuplicates: true, // In case run multiple times
        });

        console.log('Successfully seeded data to Supabase!');
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
