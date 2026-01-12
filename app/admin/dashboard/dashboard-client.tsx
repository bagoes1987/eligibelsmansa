'use client';

import { useState } from 'react';
import { Student } from '@/lib/db';
import { setEligibility, resetStudentData } from '../actions';
import { Search, RotateCcw, Users, CheckCircle, XCircle, ArrowRightCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

export default function DashboardClient({ students }: { students: Student[] }) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'all' | 'eligible' | 'not_eligible'>('all');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    const filteredStudents = students.filter(s => {
        const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
            s.nisn.includes(search) ||
            s.class.toLowerCase().includes(search.toLowerCase());

        if (filter === 'all') return matchesSearch;
        if (filter === 'eligible') return matchesSearch && s.isEligible;
        if (filter === 'not_eligible') return matchesSearch && !s.isEligible;
        return matchesSearch;
    });

    const stats = {
        total: students.length,
        eligible: students.filter(s => s.isEligible).length,
        proceed: students.filter(s => s.snbpStatus === 'proceed').length,
        withdraw: students.filter(s => s.snbpStatus === 'withdraw').length,
    };

    // Calculate Class Stats
    const classStats = students.reduce((acc, student) => {
        const className = student.class;
        if (!acc[className]) {
            acc[className] = { name: className, total: 0, eligible: 0, notEligible: 0 };
        }
        acc[className].total++;
        if (student.isEligible) {
            acc[className].eligible++;
        } else {
            acc[className].notEligible++;
        }
        return acc;
    }, {} as Record<string, { name: string, total: number, eligible: number, notEligible: number }>);

    const sortedClassStats = Object.values(classStats).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
    const paginatedStudents = filteredStudents.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-8">
            {/* Header / Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatCard
                    title="Total Siswa"
                    value={stats.total}
                    icon={Users}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Eligible"
                    value={stats.eligible}
                    icon={CheckCircle}
                    color="bg-green-500"
                />
                <StatCard
                    title="Lanjut SNBP"
                    value={stats.proceed}
                    icon={ArrowRightCircle}
                    color="bg-indigo-500"
                />
                <StatCard
                    title="Mengundurkan Diri"
                    value={stats.withdraw}
                    icon={XCircle}
                    color="bg-red-500"
                />
            </div>

            {/* Class Stats Grid */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Users size={20} className="text-indigo-600" />
                    Statistik Per Kelas
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {sortedClassStats.map((stat) => (
                        <div key={stat.name} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <h4 className="font-bold text-gray-800 mb-2 border-b pb-2">{stat.name}</h4>
                            <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Total:</span>
                                    <span className="font-medium">{stat.total}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-green-600">Eligible:</span>
                                    <span className="font-bold text-green-700">{stat.eligible}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Tidak Eligible:</span>
                                    <span className="font-medium text-gray-600">{stat.notEligible}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-2.5 text-gray-400 h-5 w-5" />
                    <input
                        type="text"
                        placeholder="Cari (Nama, NISN, Kelas)..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                    />
                </div>
                <select
                    className="w-full md:w-auto border border-gray-200 bg-gray-50 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={filter}
                    onChange={(e) => { setFilter(e.target.value as any); setCurrentPage(1); }}
                >
                    <option value="all">Semua Status</option>
                    <option value="eligible">Hanya Eligible</option>
                    <option value="not_eligible">Tidak Eligible</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                                <th className="p-4">Siswa</th>
                                <th className="p-4">Kelas</th>
                                <th className="p-4">Status Eligible</th>
                                <th className="p-4">Keputusan Siswa</th>
                                <th className="p-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-12 text-center text-gray-400">
                                        Tidak ada data siswa yang cocok.
                                    </td>
                                </tr>
                            ) : (
                                paginatedStudents.map((student) => (
                                    <StudentRow key={student.nisn} student={student} />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                        Menampilkan {paginatedStudents.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} - {Math.min(currentPage * itemsPerPage, filteredStudents.length)} dari {filteredStudents.length} siswa
                    </span>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        <span className="text-sm font-medium text-gray-700">
                            Halaman {currentPage} dari {totalPages || 1}
                        </span>
                        <button
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon: Icon, color }: any) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
                <p className="text-sm text-gray-500 mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
            </div>
            <div className={clsx("p-3 rounded-lg text-white shadow-lg shadow-opacity-20", color)}>
                <Icon size={24} />
            </div>
        </div>
    );
}

function StudentRow({ student }: { student: Student }) {
    async function toggleEligibility() {
        await setEligibility(student.nisn, !student.isEligible);
    }

    async function handleReset() {
        if (confirm(`Reset data untuk ${student.name}? Status akan kembali ke Tidak Eligible & pilihan SNBP dihapus.`)) {
            await resetStudentData(student.nisn);
        }
    }

    return (
        <tr className="hover:bg-gray-50/80 transition-colors group">
            <td className="p-4">
                <div className="font-semibold text-gray-900">{student.name}</div>
                <div className="text-xs text-gray-400 font-mono mt-0.5">{student.nisn}</div>
            </td>
            <td className="p-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {student.class}
                </span>
            </td>
            <td className="p-4">
                <button
                    onClick={toggleEligibility}
                    className={clsx(
                        "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                        student.isEligible ? 'bg-green-500' : 'bg-gray-200'
                    )}
                >
                    <span
                        aria-hidden="true"
                        className={clsx(
                            "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                            student.isEligible ? 'translate-x-5' : 'translate-x-0'
                        )}
                    />
                </button>
                <span className="ml-3 text-sm font-medium text-gray-600">
                    {student.isEligible ? 'Eligible' : 'Tidak'}
                </span>
            </td>
            <td className="p-4">
                {student.isEligible ? (
                    student.snbpStatus ? (
                        <div className="flex flex-col">
                            <span className={clsx(
                                "text-sm font-bold flex items-center gap-1",
                                student.snbpStatus === 'proceed' ? "text-indigo-600" : "text-red-500"
                            )}>
                                {student.snbpStatus === 'proceed' ? (
                                    <><CheckCircle size={14} /> Lanjut SNBP</>
                                ) : (
                                    <><XCircle size={14} /> Mengundurkan Diri</>
                                )}
                            </span>
                            {student.snbpStatus === 'withdraw' && student.reason && (
                                <span className="text-xs text-gray-500 italic mt-1 bg-red-50 p-1 rounded border border-red-100 max-w-[200px] truncate" title={student.reason}>
                                    "{student.reason}"
                                </span>
                            )}
                        </div>
                    ) : (
                        <span className="text-gray-400 text-xs italic">Belum memilih</span>
                    )
                ) : (
                    <span className="text-gray-300 text-xs">-</span>
                )}
            </td>
            <td className="p-4 text-center">
                <button
                    onClick={handleReset}
                    title="Reset Data Siswa"
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                    <RotateCcw size={18} />
                </button>
            </td>
        </tr>
    );
}
