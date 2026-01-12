'use server';

import { revalidatePath } from 'next/cache';
import { updateStudent } from '@/lib/db';

export async function setEligibility(nisn: string, isEligible: boolean) {
    await updateStudent(nisn, { isEligible });
    revalidatePath('/admin/dashboard');
    revalidatePath('/pengumuman');
}

export async function updateSnbpStatus(nisn: string, status: 'proceed' | 'withdraw', reason?: string) {
    await updateStudent(nisn, { snbpStatus: status, reason: reason || null });
    revalidatePath('/admin/dashboard');
}

export async function resetStudentData(nisn: string) {
    await updateStudent(nisn, {
        isEligible: false,
        snbpStatus: null,
        reason: null
    });
    revalidatePath('/admin/dashboard');
    revalidatePath('/pengumuman');
}
