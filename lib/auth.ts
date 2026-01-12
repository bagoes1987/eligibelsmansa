'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getStudent, Student } from './db';

const ADMIN_COOKIE = 'admin_session';
const STUDENT_COOKIE = 'student_session';

// --- Admin Auth ---

export async function loginAdmin(formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (username === 'adminsmansa' && password === 'admin123') {
        (await cookies()).set(ADMIN_COOKIE, 'true', { httpOnly: true, secure: process.env.NODE_ENV === 'production' });
        redirect('/admin/dashboard');
    } else {
        return { error: 'Username atau password salah.' };
    }
}

export async function logoutAdmin() {
    (await cookies()).delete(ADMIN_COOKIE);
    redirect('/admin/login');
}

export async function isAdmin() {
    return (await cookies()).has(ADMIN_COOKIE);
}

// --- Student Auth ---

export async function loginStudent(formData: FormData) {
    const nisn = formData.get('nisn') as string;
    const nis = formData.get('nis') as string;

    const student = await getStudent(nisn);

    if (student && student.nis === nis) {
        (await cookies()).set(STUDENT_COOKIE, student.nisn, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });
        redirect('/pengumuman');
    } else {
        return { error: 'NISN atau NIS salah.' };
    }
}

export async function logoutStudent() {
    (await cookies()).delete(STUDENT_COOKIE);
    redirect('/');
}

export async function getSeconds() {
    const nisn = (await cookies()).get(STUDENT_COOKIE)?.value;
    if (!nisn) return null;
    return getStudent(nisn);
}
