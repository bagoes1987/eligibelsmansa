const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/students.json');

try {
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    const students = JSON.parse(data);

    console.log(`Total Students: ${students.length}`);

    // Test Case 1: Arum
    const arum = students.find(s => s.nisn === '0082756141');
    if (arum) {
        console.log('\n[TEST] Arum Check:');
        console.log('NISN (User):', arum.nisn);
        console.log('NIS (Pass):', arum.nis, `(Type: ${typeof arum.nis})`);
        console.log('Expected Pass: "13470"');
        console.log('Match?', arum.nis === '13470');
    } else {
        console.log('\n[TEST] Arum NOT FOUND');
    }

    // Test Case 2: Random
    const random = students[10];
    console.log('\n[TEST] Random Student Check:');
    console.log('Name:', random.name);
    console.log('NISN:', random.nisn);
    console.log('NIS:', random.nis);

} catch (err) {
    console.error("Error reading DB:", err);
}
