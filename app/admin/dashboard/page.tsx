import { isAdmin, logoutAdmin } from '@/lib/auth';
import { getStats, getStudents } from '@/lib/db';
import { redirect } from 'next/navigation';
import { setEligibility } from '../actions';
import DashboardClient from './dashboard-client';

export default async function Dashboard() {
    const admin = await isAdmin();
    if (!admin) redirect('/admin/login');

    const students = await getStudents();
    const stats = await getStats();

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm p-4 flex justify-between items-center px-8">
                <h1 className="text-xl font-bold text-indigo-700">Admin SMAN 1 Belitang</h1>
                <form action={logoutAdmin}>
                    <button className="text-red-600 hover:text-red-800 font-medium">Logout</button>
                </form>
            </nav>

            <main className="max-w-7xl mx-auto p-6 space-y-8">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <StatCard title="Total Siswa" value={stats.total} color="bg-blue-100 text-blue-800" />
                    <StatCard title="Eligible" value={stats.eligible} color="bg-green-100 text-green-800" />
                    <StatCard title="Lanjut SNBP" value={stats.proceeding} color="bg-indigo-100 text-indigo-800" />
                    <StatCard title="Tidak Lanjut" value={stats.withdrawing} color="bg-red-100 text-red-800" />
                </div>

                {/* Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="p-4 border-b">
                        <h2 className="text-lg font-semibold text-gray-700">Daftar Siswa</h2>
                    </div>
                    <DashboardClient students={students} />
                </div>
            </main>
        </div>
    );
}

function StatCard({ title, value, color }: { title: string, value: number, color: string }) {
    return (
        <div className={`p-6 rounded-lg shadow-sm ${color}`}>
            <h3 className="text-sm font-medium opacity-80">{title}</h3>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
    );
}
