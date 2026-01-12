import { prisma } from './prisma';

export type Student = {
    id: string;
    nisn: string;
    nis: string;
    name: string;
    class: string;
    isEligible: boolean;
    snbpStatus: 'proceed' | 'withdraw' | string | null;
    reason: string | null;
};

export async function getStudents(): Promise<Student[]> {
    try {
        const students = await prisma.student.findMany({
            orderBy: { name: 'asc' }
        });
        return students as Student[];
    } catch (error) {
        console.error("Error reading DB:", error);
        return [];
    }
}

export async function getStudent(nisn: string): Promise<Student | undefined> {
    try {
        const student = await prisma.student.findUnique({
            where: { nisn }
        });
        return student as Student | undefined;
    } catch (error) {
        console.error("Error finding student:", error);
        return undefined;
    }
}

export async function updateStudent(nisn: string, updates: Partial<Student>) {
    try {
        // Only allow updating specific fields to avoid safety issues
        const updated = await prisma.student.update({
            where: { nisn },
            data: {
                // Only include fields that are actually passed in updates
                ...(updates.isEligible !== undefined && { isEligible: updates.isEligible }),
                ...(updates.snbpStatus !== undefined && { snbpStatus: updates.snbpStatus }),
                ...(updates.reason !== undefined && { reason: updates.reason }),
            }
        });
        return updated;
    } catch (error) {
        console.error("Error updating student:", error);
        return null;
    }
}

export async function getStats() {
    try {
        const [total, eligible, proceeding, withdrawing] = await Promise.all([
            prisma.student.count(),
            prisma.student.count({ where: { isEligible: true } }),
            prisma.student.count({ where: { snbpStatus: 'proceed' } }),
            prisma.student.count({ where: { snbpStatus: 'withdraw' } })
        ]);

        return {
            total,
            eligible,
            proceeding,
            withdrawing,
        };
    } catch (error) {
        console.error("Error getting stats:", error);
        return {
            total: 0,
            eligible: 0,
            proceeding: 0,
            withdrawing: 0,
        };
    }
}
