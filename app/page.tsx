'use client';

import { loginStudent } from '@/lib/auth';
import { useState } from 'react';
import Image from 'next/image';

export default function StudentLogin() {
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  async function clientAction(formData: FormData) {
    setIsLoading(true);
    const res = await loginStudent(formData);
    if (res?.error) {
      setError(res.error);
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Image src="/logo.png" alt="Logo SMAN 1 Belitang" width={80} height={80} className="drop-shadow-lg" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Cek Eligibilitas</h1>
          <p className="text-indigo-200">SMAN 1 Belitang</p>
        </div>

        <form action={clientAction} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-indigo-200 mb-1">NISN</label>
            <input
              name="nisn"
              type="text"
              required
              placeholder="Nomor Induk Siswa Nasional"
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-indigo-200 mb-1">NIS (Password)</label>
            <input
              name="nis"
              type="password"
              required
              placeholder="Nomor Induk Siswa"
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3">
              <p className="text-red-200 text-sm text-center">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform transition hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Memeriksa...' : 'Login Masuk'}
          </button>
        </form>
      </div>

      <div className="mt-8 text-center text-indigo-300 text-sm">
        <p>&copy; {new Date().getFullYear()} SMAN 1 Belitang. All rights reserved.</p>
        <div className="mt-4">
          <a href="/admin/login" className="text-xs text-indigo-400/50 hover:text-indigo-400 transition">Login Admin</a>
        </div>
      </div>
    </div>
  );
}
