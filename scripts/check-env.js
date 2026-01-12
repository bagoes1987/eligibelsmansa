require('dotenv').config();

const url = process.env.DATABASE_URL || '';
if (url) {
    // Mask password for security in logs
    const masked = url.replace(/:([^:@]+)@/, ':****@');
    console.log("Loaded DATABASE_URL:", masked);

    // Check if password ends with $
    const passwordMatch = url.match(/:([^:@]+)@/);
    if (passwordMatch) {
        const pass = passwordMatch[1];
        console.log("Password length:", pass.length);
        console.log("Password ends with $?", pass.endsWith('$'));
    }
} else {
    console.log("DATABASE_URL is not set.");
}
