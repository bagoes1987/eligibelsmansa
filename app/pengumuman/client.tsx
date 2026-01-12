'use client';

import { Student } from '@/lib/db';
import { updateSnbpStatus } from '@/app/admin/actions'; // Reuse action
import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, LogOut } from 'lucide-react';
import { logoutStudent } from '@/lib/auth';

export default function AnnouncementClient({ student }: { student: Student }) {
    const [reason, setReason] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleDecision(decision: 'proceed' | 'withdraw') {
        if (decision === 'withdraw' && !reason.trim()) {
            alert('Mohon isi alasan jika tidak melanjutkan.');
            return;
        }
        if (!confirm('Apakah anda yakin dengan pilihan ini? Pilihan tidak dapat diubah.')) return;

        setIsSubmitting(true);
        await updateSnbpStatus(student.nisn, decision, decision === 'withdraw' ? reason : undefined);
        setIsSubmitting(false);
    }

    // Determine UI state based on eligibility
    if (!student.isEligible) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full">
                    <div className="mb-6 flex justify-center">
                        <div className="bg-red-100 p-4 rounded-full">
                            <XCircle className="w-16 h-16 text-red-600" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Mohon Maaf</h2>
                    <p className="text-gray-700 text-lg mb-2">
                        <span className="font-bold">{student.name}</span>
                    </p>
                    <p className="text-red-600 font-semibold text-lg mb-4">
                        Anda dinyatakan <span className="underline">TIDAK ELIGIBLE</span> untuk mengikuti SNBP Tahun 2026.
                    </p>
                    <p className="text-gray-600 mb-6">
                        Silakan mengikuti jalur seleksi lain, seperti SPAN-PTKIN, SNBT (UTBK), Jalur Mandiri, atau pilihan lainnya.
                    </p>
                    <form action={logoutStudent}>
                        <button className="text-gray-500 hover:text-gray-700 underline text-sm">Keluar</button>
                    </form>
                </div>
            </div>
        );
    }

    // Eligible Flow
    return (
        <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white p-4 md:p-8">
            <div className="max-w-3xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-2xl font-bold text-indigo-900">Pengumuman Siswa Eligible</h1>
                        <p className="text-indigo-600">SMAN 1 Belitang</p>
                    </div>
                    <form action={logoutStudent}>
                        <button className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition bg-white px-4 py-2 rounded-lg shadow-sm border">
                            <LogOut size={18} /> Keluar
                        </button>
                    </form>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8 border border-indigo-100"
                >
                    <div className="bg-green-600 p-8 text-center text-white">
                        <CheckCircle className="w-20 h-20 mx-auto mb-4 text-green-200" />
                        <h2 className="text-3xl font-bold mb-2">Selamat!</h2>
                        <p className="text-green-100 text-lg">
                            Anda dinyatakan <span className="font-bold bg-white text-green-700 px-3 py-1 rounded-full mx-1">ELIGIBLE</span>
                        </p>
                    </div>

                    <div className="p-8">
                        <div className="grid grid-cols- md:grid-cols-2 gap-8 mb-8 border-b pb-8">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Nama Siswa</p>
                                <p className="text-xl font-semibold text-gray-900">{student.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Kelas</p>
                                <p className="text-xl font-semibold text-gray-900">{student.class}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 mb-1">NISN</p>
                                <p className="text-lg font-mono text-gray-700">{student.nisn}</p>
                            </div>
                        </div>

                        {/* Decision Section */}
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-4">Konfirmasi Keikutsertaan SNBP</h3>

                            {student.snbpStatus ? (
                                <div className={`p-6 rounded-xl border-l-4 ${student.snbpStatus === 'proceed' ? 'bg-indigo-50 border-indigo-500' : 'bg-orange-50 border-orange-500'}`}>
                                    <p className="text-gray-700 mb-1">Status pilihan anda:</p>
                                    <p className={`text-xl font-bold ${student.snbpStatus === 'proceed' ? 'text-indigo-700' : 'text-orange-700'}`}>
                                        {student.snbpStatus === 'proceed' ? 'MEMILIH LANJUT SNBP' : 'TIDAK MENGIKUTI SNBP'}
                                    </p>
                                    {student.reason && (
                                        <p className="mt-2 text-gray-600 bg-white/50 p-3 rounded italic">"{student.reason}"</p>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <p className="text-gray-600">
                                        Silakan tentukan apakah anda ingin melanjutkan proses pendaftaran SNBP atau tidak. Pilihan ini akan didata oleh sekolah.
                                    </p>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        {/* Option 1: Proceed */}
                                        <button
                                            onClick={() => handleDecision('proceed')}
                                            disabled={isSubmitting}
                                            className="group p-6 border-2 border-indigo-100 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition text-left relative overflow-hidden"
                                        >
                                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20">
                                                <CheckCircle className="w-24 h-24 text-indigo-600" />
                                            </div>
                                            <span className="block text-lg font-bold text-indigo-900 mb-2">Ya, Lanjut SNBP</span>
                                            <span className="text-sm text-indigo-700">Saya bersedia mengikuti rangkaian seleksi SNBP dan menerima segala ketentuannya.</span>
                                        </button>

                                        {/* Option 2: Withdraw */}
                                        <div className="p-6 border-2 border-red-100 rounded-xl hover:border-red-500 hover:bg-red-50 transition text-left">
                                            <span className="block text-lg font-bold text-red-900 mb-2">Tidak Mengambil</span>
                                            <textarea
                                                className="w-full mt-2 p-3 border rounded-md text-sm text-black"
                                                placeholder="Tuliskan alasan anda (Wajib diisi)..."
                                                rows={3}
                                                value={reason}
                                                onChange={(e) => setReason(e.target.value)}
                                            />
                                            <button
                                                onClick={() => handleDecision('withdraw')}
                                                disabled={isSubmitting}
                                                className="mt-4 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition font-medium"
                                            >
                                                Kirim Keputusan Tidak Lanjut
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
